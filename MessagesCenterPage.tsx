import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft,
  Search,
  Plus,
  Send,
  Paperclip,
  MoreHorizontal,
  Phone,
  Video,
  Info,
  Archive,
  Star,
  Circle,
  CheckCheck,
  MessageSquarePlus,
  Users,
  Settings
} from "lucide-react";

export function MessagesCenterPage() {
  const navigate = useNavigate();
  const [selectedChat, setSelectedChat] = useState("1");
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Mock conversations data
  const conversations = [
    {
      id: "1",
      participant: {
        name: "Dr. Sarah Chen",
        avatar: "/placeholder.svg",
        title: "Professor of Neuroscience",
        university: "Stanford University",
        isOnline: true
      },
      lastMessage: {
        content: "Thanks for sharing that research paper! The methodology section was particularly insightful.",
        timestamp: "2 min ago",
        isRead: true,
        fromMe: false
      },
      unreadCount: 0,
      isPinned: true
    },
    {
      id: "2",
      participant: {
        name: "Prof. Michael Rodriguez",
        avatar: "/placeholder.svg",
        title: "Senior Researcher",
        university: "MIT",
        isOnline: false,
        lastSeen: "1 hour ago"
      },
      lastMessage: {
        content: "Looking forward to our collaboration meeting next week!",
        timestamp: "1 hour ago",
        isRead: true,
        fromMe: true
      },
      unreadCount: 0,
      isPinned: false
    },
    {
      id: "3",
      participant: {
        name: "Dr. Emily Watson",
        avatar: "/placeholder.svg",
        title: "Neuroscientist",
        university: "Harvard Medical School",
        isOnline: true
      },
      lastMessage: {
        content: "Have you seen the latest findings on neural plasticity? I think it relates to your work.",
        timestamp: "3 hours ago",
        isRead: false,
        fromMe: false
      },
      unreadCount: 2,
      isPinned: false
    },
    {
      id: "4",
      participant: {
        name: "Dr. James Park",
        avatar: "/placeholder.svg",
        title: "Clinical Researcher",
        university: "Johns Hopkins",
        isOnline: false,
        lastSeen: "2 days ago"
      },
      lastMessage: {
        content: "The conference presentation was excellent! Would love to discuss some follow-up questions.",
        timestamp: "1 day ago",
        isRead: false,
        fromMe: false
      },
      unreadCount: 1,
      isPinned: false
    }
  ];

  // Mock messages for selected chat
  const messages = [
    {
      id: "1",
      content: "Hi! I came across your recent publication on neural plasticity. Really fascinating work!",
      timestamp: "Yesterday 2:30 PM",
      fromMe: false,
      isRead: true
    },
    {
      id: "2",
      content: "Thank you! I'm glad you found it interesting. Are you working on something similar?",
      timestamp: "Yesterday 2:45 PM",
      fromMe: true,
      isRead: true
    },
    {
      id: "3",
      content: "Yes, actually! I'm investigating compensatory mechanisms in aging. Your findings about bilateral activation patterns are very relevant to my research.",
      timestamp: "Yesterday 3:15 PM",
      fromMe: false,
      isRead: true
    },
    {
      id: "4",
      content: "That's wonderful! I'd love to hear more about your approach. Have you considered the role of cognitive reserve in these mechanisms?",
      timestamp: "Yesterday 3:30 PM",
      fromMe: true,
      isRead: true
    },
    {
      id: "5",
      content: "Absolutely! I've been exploring that angle as well. I actually have some preliminary data that might interest you. Would you be open to a brief call to discuss?",
      timestamp: "Today 9:15 AM",
      fromMe: false,
      isRead: true
    },
    {
      id: "6",
      content: "That sounds great! I'm free this afternoon if that works for you. I'll send you my calendar link.",
      timestamp: "Today 10:30 AM",
      fromMe: true,
      isRead: true
    },
    {
      id: "7",
      content: "Perfect! I've just shared a research paper that might be relevant to our discussion. Looking forward to our chat!",
      timestamp: "Today 11:45 AM",
      fromMe: false,
      isRead: true
    },
    {
      id: "8",
      content: "Thanks for sharing that research paper! The methodology section was particularly insightful.",
      timestamp: "2 min ago",
      fromMe: false,
      isRead: false
    }
  ];

  const selectedConversation = conversations.find(c => c.id === selectedChat);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Add message logic here
      setNewMessage("");
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.participant.university.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-semibold">Messages</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <MessageSquarePlus className="h-4 w-4 mr-2" />
              New Chat
            </Button>
            <Button variant="outline" size="sm">
              <Users className="h-4 w-4 mr-2" />
              Group Chat
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Conversations Sidebar */}
        <div className="w-80 border-r bg-card/30">
          {/* Search */}
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Conversations List */}
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedChat === conversation.id
                      ? "bg-primary/10 border border-primary/20"
                      : "hover:bg-muted/50"
                  }`}
                  onClick={() => setSelectedChat(conversation.id)}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={conversation.participant.avatar} />
                        <AvatarFallback>
                          {conversation.participant.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {conversation.participant.isOnline && (
                        <Circle className="absolute -bottom-1 -right-1 h-3 w-3 fill-green-500 text-green-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm truncate">
                            {conversation.participant.name}
                          </p>
                          {conversation.isPinned && (
                            <Star className="h-3 w-3 fill-current text-yellow-500" />
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">
                            {conversation.lastMessage.timestamp}
                          </span>
                          {conversation.unreadCount > 0 && (
                            <Badge variant="default" className="h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center">
                              {conversation.unreadCount}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mb-1">
                        {conversation.participant.university}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className={`text-sm truncate ${
                          conversation.lastMessage.isRead ? "text-muted-foreground" : "font-medium"
                        }`}>
                          {conversation.lastMessage.fromMe && "You: "}
                          {conversation.lastMessage.content}
                        </p>
                        {conversation.lastMessage.fromMe && conversation.lastMessage.isRead && (
                          <CheckCheck className="h-3 w-3 text-primary ml-1" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="border-b bg-card/50 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={selectedConversation.participant.avatar} />
                        <AvatarFallback>
                          {selectedConversation.participant.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {selectedConversation.participant.isOnline && (
                        <Circle className="absolute -bottom-1 -right-1 h-3 w-3 fill-green-500 text-green-500" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{selectedConversation.participant.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedConversation.participant.isOnline
                          ? "Online"
                          : `Last seen ${selectedConversation.participant.lastSeen}`
                        }
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Info className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.fromMe ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`max-w-xs lg:max-w-md ${
                        message.fromMe
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      } rounded-lg p-3`}>
                        <p className="text-sm">{message.content}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className={`text-xs ${
                            message.fromMe ? "text-primary-foreground/70" : "text-muted-foreground"
                          }`}>
                            {message.timestamp}
                          </span>
                          {message.fromMe && (
                            <CheckCheck className={`h-3 w-3 ml-2 ${
                              message.isRead ? "text-primary-foreground" : "text-primary-foreground/50"
                            }`} />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex items-end gap-3">
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <div className="flex-1">
                    <Textarea
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="min-h-[60px] resize-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Press Enter to send, Shift+Enter for new line
                </p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquarePlus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Select a conversation</h3>
                <p className="text-muted-foreground">
                  Choose a conversation from the sidebar to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}