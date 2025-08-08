'use client'

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, Send } from "lucide-react";

interface ChatWindowProps {
  userName: string;
  onClose: () => void;
}

export function ChatWindow({ userName, onClose }: ChatWindowProps) {
  const [message, setMessage] = useState("");
  const [messages] = useState([
    {
      id: 1,
      sender: userName,
      content: "Hi! I saw your post about neural plasticity. Very interesting work!",
      timestamp: "2:30 PM"
    },
    {
      id: 2,
      sender: "You",
      content: "Thank you! Yes, we're excited about the findings. Are you working on similar research?",
      timestamp: "2:32 PM"
    },
    {
      id: 3,
      sender: userName,
      content: "Yes, I'm studying cognitive enhancement in aging populations. Would love to collaborate!",
      timestamp: "2:35 PM"
    }
  ]);

  const handleSend = () => {
    if (message.trim()) {
      // Handle sending message
      setMessage("");
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[500px] bg-background border rounded-lg shadow-lg flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback>
                {userName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-sm">{userName}</CardTitle>
              <div className="text-xs text-muted-foreground">Online</div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                msg.sender === "You"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
            >
              <div className="text-sm">{msg.content}</div>
              <div className="text-xs opacity-70 mt-1">{msg.timestamp}</div>
            </div>
          </div>
        ))}
      </CardContent>

      <div className="p-4 border-t">
        <div className="flex gap-2">
          <Input
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button size="sm" onClick={handleSend}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
