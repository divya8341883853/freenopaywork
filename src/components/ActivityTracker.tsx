'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TrendingUp, Users, BookOpen, Calendar, Clock } from "lucide-react";

export function ActivityTracker() {
  const activities = [
    {
      id: 1,
      type: "connection",
      user: "Dr. Sarah Chen",
      action: "accepted your connection request",
      timestamp: "2 hours ago",
      avatar: "/placeholder.svg"
    },
    {
      id: 2,
      type: "publication",
      user: "Prof. Michael Rodriguez",
      action: "published a new article",
      timestamp: "4 hours ago",
      avatar: "/placeholder.svg"
    },
    {
      id: 3,
      type: "event",
      user: "Neuroscience Symposium",
      action: "registration opens in 3 days",
      timestamp: "1 day ago",
      avatar: "/placeholder.svg"
    }
  ];

  const stats = [
    { label: "New Connections", value: "12", change: "+3", trend: "up" },
    { label: "Publications", value: "8", change: "+2", trend: "up" },
    { label: "Events", value: "3", change: "+1", trend: "up" }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "connection": return <Users className="h-4 w-4" />;
      case "publication": return <BookOpen className="h-4 w-4" />;
      case "event": return <Calendar className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "connection": return "text-blue-500";
      case "publication": return "text-green-500";
      case "event": return "text-orange-500";
      default: return "text-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Activity Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-green-600">{stat.change}</div>
                  <div className="text-xs text-muted-foreground">This week</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={activity.avatar} />
                  <AvatarFallback>
                    {activity.user.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={getActivityColor(activity.type)}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <span className="text-sm font-medium">{activity.user}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {activity.action}
                  </p>
                  <div className="text-xs text-muted-foreground mt-1">
                    {activity.timestamp}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
