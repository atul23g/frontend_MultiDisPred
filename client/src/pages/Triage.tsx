import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, MessageSquare } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// TODO: Remove mock data
const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "Hello! I'm Dr. Intelligence, your AI medical assistant. I've reviewed your recent health data and I'm here to help answer your questions.\n\n**Your Latest Health Summary:**\n• Health Score: 72/100 (Medium Risk)\n• Key Areas: Blood pressure normal, elevated blood sugar detected\n• Recent Upload: Blood Test Results (Jan 15, 2025)\n\nHow can I assist you today?",
    timestamp: new Date(),
  },
];

export default function Triage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // TODO: Remove mock AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Thank you for your question. Based on your recent health data, here's my analysis:\n\n**Analysis:**\nYour elevated blood sugar level (240 mg/dL) is above the normal range. This could indicate prediabetes or diabetes, depending on the test type and your fasting status.\n\n**Recommendations:**\n• Schedule a follow-up with your healthcare provider\n• Monitor your blood sugar regularly\n• Consider dietary modifications (reduce refined sugars)\n• Increase physical activity to 150 minutes per week\n\n**Next Steps:**\nConsult with your doctor for a comprehensive diabetes screening, including HbA1c test.\n\n**Disclaimer:** This information is for educational purposes only and does not constitute medical advice. Please consult with a healthcare professional for personalized medical guidance.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <MessageSquare className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">Dr. Intelligence</h1>
          </div>
          <p className="text-muted-foreground">
            Your AI-powered medical assistant for personalized health guidance
          </p>
        </div>

        <Card className="flex-1 flex flex-col">
          <ScrollArea className="flex-1 p-6">
            <div className="space-y-6">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  data-testid={`message-${message.role}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-4 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground rounded-tr-sm"
                        : "bg-muted rounded-tl-sm"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <CardContent className="border-t p-4">
            <div className="flex gap-2">
              <Input
                placeholder="Ask Dr. Intelligence a question..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                data-testid="input-message"
              />
              <Button onClick={handleSend} size="icon" data-testid="button-send">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
