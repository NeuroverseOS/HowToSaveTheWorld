import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Send } from "lucide-react";
import { loadState } from "@/lib/state-engine";
import { toast } from "@/hooks/use-toast";
import { streamEchelonWithFallback } from "@/lib/echelon-direct";
import { readEchelonStream } from "@/lib/echelon-stream";
import type { WorkMode } from "@/lib/work-engine";

export default function WorkSessionPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [currentMode, setCurrentMode] = useState<WorkMode | null>(null);
  const [workContext, setWorkContext] = useState<any>(null);

  useEffect(() => {
    const state = loadState();
    if (!state || !state.work?.current_mode || !state.work?.current_context) {
      navigate("/work");
      return;
    }
    
    setCurrentMode(state.work.current_mode);
    setWorkContext(state.work.current_context);

    // Initial context lock message
    const initialMessage = {
      role: "assistant",
      content: `${state.work.current_mode.charAt(0).toUpperCase() + state.work.current_mode.slice(1)} Mode activated. Context locked:\n\nProject: ${state.work.current_context.project_name}\n\nDescribe your next step or ask a question to begin.`
    };
    setMessages([initialMessage]);
  }, [navigate]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isStreaming) return;

    const userMessage = { role: "user", content: inputMessage };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsStreaming(true);

    try {
      const state = loadState();
      if (!state) throw new Error("State not found");

      const response = await streamEchelonWithFallback({
        mode: currentMode,
        currentStage: "work",
        // The canned "context locked" greeting is interface, not conversation.
        messages: [...messages.slice(1), userMessage],
        workContext,
        userData: {
          callsign: state.user.vanguard.callsign,
          userId: state.user.id,
          language: state.user.language,
          // The identity the training built — local-first, so Work Mode
          // sharpens with every mission for anonymous operators too.
          archetype: state.user.archetype,
          identity_traits: state.identity?.unlocked_traits ?? [],
          missions_completed: state.progress.lessons_completed.length,
        },
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => null);
        const detail = data?.error?.message ?? data?.error;
        throw new Error(typeof detail === "string" ? detail : `Your AI provider returned an error (HTTP ${response.status}).`);
      }

      const history = [...messages, userMessage];
      const reply = await readEchelonStream(response.body, (text) =>
        setMessages([...history, { role: "assistant", content: text }])
      );
      if (!reply) throw new Error("Your AI provider sent an empty reply. Try again.");
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Echelon can't reach your AI",
        description: error instanceof Error ? error.message : "Failed to communicate with Echelon",
        variant: "destructive",
      });
    } finally {
      setIsStreaming(false);
    }
  };

  const handleEndSession = () => {
    navigate("/work");
  };

  const modeColors = {
    design: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    build: "text-neuro-cyan bg-neuro-cyan/10 border-neuro-cyan/30",
    lead: "text-neuro-orange bg-neuro-orange/10 border-neuro-orange/30",
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-neuro-border bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={handleEndSession}
                className="text-neuro-cyan hover:text-neuro-cyan/80"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                End Session
              </Button>
              {currentMode && (
                <Badge className={modeColors[currentMode]}>
                  {currentMode.charAt(0).toUpperCase() + currentMode.slice(1)} Mode
                </Badge>
              )}
            </div>
            {workContext && (
              <div className="text-sm text-muted-foreground">
                {workContext.project_name}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-6 flex flex-col max-w-4xl">
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          {messages.map((msg, idx) => (
            <Card
              key={idx}
              className={`p-4 ${
                msg.role === "user"
                  ? "bg-neuro-cyan/10 border-neuro-cyan/30 ml-12"
                  : "bg-card mr-12"
              }`}
            >
              <div className="text-sm whitespace-pre-wrap">{msg.content}</div>
            </Card>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
            placeholder="Type your message..."
            disabled={isStreaming}
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={isStreaming || !inputMessage.trim()}
            className="bg-neuro-cyan hover:bg-neuro-cyan/90 text-background"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </main>
    </div>
  );
}
