'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, MessageCircle, UserPlus, BookOpen, X } from "lucide-react";

export function NotificationCenter() {
  const notifications = [
    {
      id: 1,
      type: "connection",
      title: "Dr. Sarah Chen accepted your connection request",
      message: "You are now connected with Dr. Sarah Chen",
      timestamp: "2 hours ago",
      read: false,
      avatar: "/placeholder.svg"
    },
    {
      id: 2,
      type: "message",
      title: "New message from Prof. Michael Rodriguez",
      message: "Hi! I'd like to discuss your recent research on neural plasticity...",
      timestamp: "4 hours ago",
      read: false,
      avatar: "/placeholder.svg"
    },
    {
      id: 3,
      type: "publication",
      title: "New publication from your network",
      message: "Dr. Emily Johnson published 'CRISPR-Cas9 Efficiency in Primary Human Cells'",
      timestamp: "1 day ago",
      read: true,
      avatar: "/placeholder.svg"
    },
    {
      id: 4,
      type: "event",
      title: "Upcoming event reminder",
      message: "Neuroscience Symposium 2024 starts in 3 days",
      timestamp: "2 days ago",
      read: true,
      avatar: "/placeholder.svg"
    }
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "connection": return <UserPlus className="h-4 w-4" />;
      case "message": return <MessageCircle className="h-4 w-4" />;
      case "publication": return <BookOpen className="h-4 w-4" />;
      case "event": return <Bell className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "connection": return "text-blue-500";
      case "message": return "text-green-500";
      case "publication": return "text-purple-500";
      case "event": return "text-orange-500";
      default: return "text-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <Button variant="outline" size="sm">
              Mark all as read
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Stay updated with your network activity and important events.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <Card key={notification.id} className={`${!notification.read ? 'border-primary/20 bg-primary/5' : ''}`}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={notification.avatar} />
                  <AvatarFallback>
                    {notification.title.split(' ').slice(0, 2).map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className={getNotificationColor(notification.type)}>
                          {getNotificationIcon(notification.type)}
                        </div>
                        <h3 className="font-semibold text-sm">{notification.title}</h3>
                        {!notification.read && (
                          <Badge variant="default" className="text-xs">
                            New
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {notification.message}
                      </p>
                      <div className="text-xs text-muted-foreground">
                        {notification.timestamp}
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
