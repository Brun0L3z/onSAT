import { pgTable, text, serial, integer, boolean, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Agent authentication table
export const agents = pgTable("agents", {
  id: serial("id").primaryKey(),
  agentNumber: varchar("agent_number", { length: 50 }).unique().notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  lastAccessAt: timestamp("last_access_at")
});

export const insertAgentSchema = createInsertSchema(agents).pick({
  agentNumber: true,
  isActive: true
});

export type InsertAgent = z.infer<typeof insertAgentSchema>;
export type Agent = typeof agents.$inferSelect;

// Agent sessions table for authentication tracking
export const agentSessions = pgTable("agent_sessions", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 255 }).unique().notNull(),
  agentNumber: varchar("agent_number", { length: 50 }).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at").notNull()
});

export const insertAgentSessionSchema = createInsertSchema(agentSessions).pick({
  sessionId: true,
  agentNumber: true,
  expiresAt: true
});

export type InsertAgentSession = z.infer<typeof insertAgentSessionSchema>;
export type AgentSession = typeof agentSessions.$inferSelect;
