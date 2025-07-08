import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Shield, Key } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface AgentAuthProps {
  onAuthenticated: (sessionId: string, agentNumber: string) => void;
}

export function AgentAuth({ onAuthenticated }: AgentAuthProps) {
  const [agentNumber, setAgentNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agentNumber.trim()) {
      setError("Please enter your agent number");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await apiRequest("/api/agent/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ agentNumber: agentNumber.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        // Store session in localStorage
        localStorage.setItem("agentSessionId", data.sessionId);
        localStorage.setItem("agentNumber", agentNumber.trim());
        onAuthenticated(data.sessionId, agentNumber.trim());
      } else {
        setError(data.message || "Authentication failed");
      }
    } catch (error) {
      console.error("Agent login error:", error);
      setError("Failed to connect to authentication server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md mx-auto shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-gray-900">Agent Access</CardTitle>
            <CardDescription className="text-gray-600 mt-2">
              Enter your agent number provided by the system administrator to access the agent portal
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="agentNumber" className="text-sm font-medium text-gray-700">
                Agent Number
              </Label>
              <div className="relative">
                <Key className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="agentNumber"
                  type="text"
                  value={agentNumber}
                  onChange={(e) => setAgentNumber(e.target.value)}
                  placeholder="Enter your agent number"
                  className="pl-10"
                  disabled={isLoading}
                  autoFocus
                />
              </div>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || !agentNumber.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                "Access Agent Portal"
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="text-center text-sm text-gray-500">
              <p className="mb-2">Don't have an agent number?</p>
              <p>
                Contact your system administrator or{" "}
                <a 
                  href="/contact" 
                  className="text-blue-600 hover:text-blue-700 underline"
                >
                  get in touch with us
                </a>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}