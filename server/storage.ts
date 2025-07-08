import { users, agents, agentSessions, type User, type InsertUser, type Agent, type InsertAgent, type AgentSession, type InsertAgentSession } from "@shared/schema";
import { db } from "./db";
import { eq, and, gt } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Agent authentication methods
  validateAgent(agentNumber: string): Promise<Agent | undefined>;
  createAgentSession(sessionData: InsertAgentSession): Promise<AgentSession>;
  getValidAgentSession(sessionId: string): Promise<AgentSession | undefined>;
  deleteAgentSession(sessionId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Agent authentication methods
  async validateAgent(agentNumber: string): Promise<Agent | undefined> {
    const [agent] = await db
      .select()
      .from(agents)
      .where(and(eq(agents.agentNumber, agentNumber), eq(agents.isActive, true)));
    
    if (agent) {
      // Update last access time
      await db
        .update(agents)
        .set({ lastAccessAt: new Date() })
        .where(eq(agents.agentNumber, agentNumber));
    }
    
    return agent || undefined;
  }

  async createAgentSession(sessionData: InsertAgentSession): Promise<AgentSession> {
    const [session] = await db
      .insert(agentSessions)
      .values(sessionData)
      .returning();
    return session;
  }

  async getValidAgentSession(sessionId: string): Promise<AgentSession | undefined> {
    const [session] = await db
      .select()
      .from(agentSessions)
      .where(and(
        eq(agentSessions.sessionId, sessionId),
        gt(agentSessions.expiresAt, new Date())
      ));
    return session || undefined;
  }

  async deleteAgentSession(sessionId: string): Promise<void> {
    await db
      .delete(agentSessions)
      .where(eq(agentSessions.sessionId, sessionId));
  }
}

export const storage = new DatabaseStorage();
