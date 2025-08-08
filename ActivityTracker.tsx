import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Heart,
  MessageCircle,
  Share2,
  UserPlus,
  BookOpen,
  Award,
  TrendingUp,
  Clock,
  Users,
  Calendar,
  Target,
  Zap
} from "lucide-react";

interface Activity {
  id: string;
  type: "respect" | "comment" | "share" | "connection" | "post" | "article" | "achievement";
  title: string;
  description: string;
  timestamp: Date;
  users: Array<{
    name: string;
    avatar: string;
  }>;
  count?: number;
  isNew?: boolean;
}

interface ActivityStats {
  todayRespects: number;
  todayConnections: number;
  weeklyPosts: number;
  totalFollowers: number;
  impactScore: number;
  trending: boolean;
}

export function ActivityTracker() {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: "1",
      type: "respect",
      title: "Your post gained 15 respects",
      description: "Neural plasticity research is getting attention",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      users: [
        { name: "Dr. Sarah Chen", avatar: "/placeholder.svg" },
        { name: "Prof. Johnson", avatar: "/placeholder.svg" },
        { name: "Dr. Williams", avatar: "/placeholder.svg" }
      ],
      count: 15,
      isNew: true
    },
    {
      id: "2",
      type: "connection",
      title: "3 new connections",
      description: "Researchers from Harvard, MIT, and Stanford",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      users: [
        { name: "Dr. Emily Johnson", avatar: "/placeholder.svg" },
        { name: "Prof. David Kim", avatar: "/placeholder.svg" },
        { name: "Dr. Lisa Wang", avatar: "/placeholder.svg" }
      ],
      count: 3,
      isNew: true
    },
    {
      id: "3",
      type: "comment",
      title: "Active discussion on your article",
      description: "8 researchers are discussing your methodology",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      users: [
        { name: "Prof. Rodriguez", avatar: "/placeholder.svg" },
        { name: "Dr. Thompson", avatar: "/placeholder.svg" }
      ],
      count: 8,
      isNew: false
    },
    {
      id: "4",
      type: "achievement",
      title: "Rising Star Badge Earned!",
      description: "Your research impact is in the top 10% this month",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      users: [],
      isNew: false
    },
    {
      id: "5",
      type: "share",
      title: "Your article was shared 25 times",
      description: "Spreading across academic networks",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      users: [
        { name: "Prof. Martinez", avatar: "/placeholder.svg" },
        { name: "Dr. Anderson", avatar: "/placeholder.svg" }
      ],
      count: 25,
      isNew: false
    }
  ]);

  const [stats, setStats] = useState<ActivityStats>({
    todayRespects: 23,
    todayConnections: 5,
    weeklyPosts: 3,
    totalFollowers: 1247,
    impactScore: 8.7,
    trending: true
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "respect":
        return <Heart className="h-4 w-4 text-red-500" />;
      case "comment":
        return <MessageCircle className="h-4 w-4 text-blue-500" />;
      case "connection":
        return <UserPlus className="h-4 w-4 text-green-500" />;
      case "share":
        return <Share2 className="h-4 w-4 text-purple-500" />;
      case "post":
        return <BookOpen className="h-4 w-4 text-indigo-500" />;
      case "article":
        return <BookOpen className="h-4 w-4 text-orange-500" />;
      case "achievement":
        return <Award className="h-4 w-4 text-yellow-500" />;
      default:
        return <Zap className="h-4 w-4" />;
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update stats to simulate real-time activity
      if (Math.random() > 0.7) {
        setStats(prev => ({
          ...prev,
          todayRespects: prev.todayRespects + Math.floor(Math.random() * 3),
          impactScore: Math.round((prev.impactScore + Math.random() * 0.2 - 0.1) * 10) / 10
        }));
      }
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const markAllAsRead = () => {
    setActivities(activities.map(activity => ({ ...activity, isNew: false })));
  };

  return (
    <div className="space-y-4">
      {/* Activity Stats */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Your Impact Today
            </CardTitle>
            {stats.trending && (
              <Badge variant="destructive" className="text-xs">
                <Zap className="h-3 w-3 mr-1" />
                Trending
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-500">{stats.todayRespects}</div>
              <div className="text-sm text-muted-foreground">Respects Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-500">{stats.todayConnections}</div>
              <div className="text-sm text-muted-foreground">New Connections</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-500">{stats.weeklyPosts}</div>
              <div className="text-sm text-muted-foreground">Posts This Week</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-500">{stats.totalFollowers}</div>
              <div className="text-sm text-muted-foreground">Total Followers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">{stats.impactScore}</div>
              <div className="text-sm text-muted-foreground">Impact Score</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Activity
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              Mark all as read
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[400px]">
            {activities.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No recent activity</p>
              </div>
            ) : (
              <div className="divide-y">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className={`p-4 hover:bg-muted/50 transition-colors ${
                      activity.isNew ? "bg-blue-50/50" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className="flex-shrink-0 mt-1">
                        {getActivityIcon(activity.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-sm flex items-center gap-2">
                              {activity.title}
                              {activity.isNew && (
                                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                              )}
                              {activity.count && (
                                <Badge variant="secondary" className="text-xs">
                                  {activity.count}
                                </Badge>
                              )}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              {activity.description}
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                              {getTimeAgo(activity.timestamp)}
                            </p>
                          </div>
                        </div>

                        {/* User Avatars */}
                        {activity.users.length > 0 && (
                          <div className="flex items-center gap-2 mt-3">
                            <div className="flex -space-x-2">
                              {activity.users.slice(0, 3).map((user, index) => (
                                <Avatar key={index} className="h-6 w-6 border-2 border-background">
                                  <AvatarImage src={user.avatar} />
                                  <AvatarFallback className="text-xs">{user.name[0]}</AvatarFallback>
                                </Avatar>
                              ))}
                              {activity.users.length > 3 && (
                                <div className="h-6 w-6 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                                  <span className="text-xs font-medium">+{activity.users.length - 3}</span>
                                </div>
                              )}
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {activity.users.slice(0, 2).map(u => u.name.split(' ')[0]).join(', ')}
                              {activity.users.length > 2 && ` and ${activity.users.length - 2} others`}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Target className="h-5 w-5" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Users className="h-5 w-5" />
            <span className="text-sm">Find Collaborators</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <BookOpen className="h-5 w-5" />
            <span className="text-sm">Share Research</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <Calendar className="h-5 w-5" />
            <span className="text-sm">Join Events</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2">
            <TrendingUp className="h-5 w-5" />
            <span className="text-sm">View Analytics</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}