import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  ArrowLeft,
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Heart,
  MessageCircle,
  Share2,
  UserPlus,
  BookOpen,
  Calendar,
  Settings,
  Filter,
  MoreHorizontal,
  Eye,
  EyeOff,
  Archive,
  Trash2,
  Circle
} from "lucide-react";

export function NotificationsPage() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("all");
  const [filter, setFilter] = useState("unread");

  // Mock notifications data
  const notifications = [
    {
      id: "1",
      type: "respect",
      title: "New respect on your post",
      message: "Dr. Sarah Chen and 5 others respected your post about neural plasticity research.",
      avatar: "/placeholder.svg",
      user: "Dr. Sarah Chen",
      timestamp: "2 minutes ago",
      isRead: false,
      isNew: true,
      actionUrl: "/network/posts/123"
    },
    {
      id: "2",
      type: "comment",
      title: "New comment on your article",
      message: "Prof. Michael Rodriguez commented on your article 'Neural Plasticity in Aging': \"Fascinating methodology! Would love to discuss the statistical approach.\"",
      avatar: "/placeholder.svg",
      user: "Prof. Michael Rodriguez",
      timestamp: "15 minutes ago",
      isRead: false,
      isNew: true,
      actionUrl: "/network/articles/456"
    },
    {
      id: "3",
      type: "connection",
      title: "New connection request",
      message: "Dr. Emily Watson wants to connect with you. You have 2 mutual connections.",
      avatar: "/placeholder.svg",
      user: "Dr. Emily Watson",
      timestamp: "1 hour ago",
      isRead: false,
      isNew: false,
      actionUrl: "/network/people/789"
    },
    {
      id: "4",
      type: "share",
      title: "Your article was shared",
      message: "Dr. James Park shared your article 'Therapeutic Interventions for Cognitive Decline' with their network.",
      avatar: "/placeholder.svg",
      user: "Dr. James Park",
      timestamp: "3 hours ago",
      isRead: true,
      isNew: false,
      actionUrl: "/network/articles/789"
    },
    {
      id: "5",
      type: "message",
      title: "New message",
      message: "Dr. Lisa Wong sent you a message about potential collaboration opportunities.",
      avatar: "/placeholder.svg",
      user: "Dr. Lisa Wong",
      timestamp: "5 hours ago",
      isRead: false,
      isNew: false,
      actionUrl: "/network/messages/101"
    },
    {
      id: "6",
      type: "article",
      title: "New article from your network",
      message: "Prof. David Kim published a new article: 'Machine Learning Applications in Neuroscience Research'",
      avatar: "/placeholder.svg",
      user: "Prof. David Kim",
      timestamp: "1 day ago",
      isRead: true,
      isNew: false,
      actionUrl: "/network/articles/202"
    },
    {
      id: "7",
      type: "event",
      title: "Event reminder",
      message: "The 'International Conference on Neural Networks' starts tomorrow. Don't forget to attend your scheduled sessions.",
      avatar: "/placeholder.svg",
      user: "Conference Organizer",
      timestamp: "1 day ago",
      isRead: false,
      isNew: false,
      actionUrl: "/events/303"
    },
    {
      id: "8",
      type: "collaboration",
      title: "Collaboration invitation",
      message: "Stanford Research Group invited you to collaborate on their 'Brain Aging Initiative' project.",
      avatar: "/placeholder.svg",
      user: "Stanford Research Group",
      timestamp: "2 days ago",
      isRead: true,
      isNew: false,
      actionUrl: "/network/collaborations/404"
    }
  ];

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "respect":
        return <Heart className="h-4 w-4 text-red-500" />;
      case "comment":
        return <MessageCircle className="h-4 w-4 text-blue-500" />;
      case "connection":
        return <UserPlus className="h-4 w-4 text-green-500" />;
      case "share":
        return <Share2 className="h-4 w-4 text-purple-500" />;
      case "message":
        return <MessageCircle className="h-4 w-4 text-indigo-500" />;
      case "article":
        return <BookOpen className="h-4 w-4 text-orange-500" />;
      case "event":
        return <Calendar className="h-4 w-4 text-yellow-500" />;
      case "collaboration":
        return <UserPlus className="h-4 w-4 text-cyan-500" />;
      default:
        return <Bell className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const filterNotifications = (notifications: any[], tab: string, filter: string) => {
    let filtered = notifications;

    // Filter by tab
    if (tab !== "all") {
      filtered = filtered.filter(n => n.type === tab);
    }

    // Filter by read status
    if (filter === "unread") {
      filtered = filtered.filter(n => !n.isRead);
    } else if (filter === "read") {
      filtered = filtered.filter(n => n.isRead);
    }

    return filtered;
  };

  const markAsRead = (id: string) => {
    // Mark notification as read logic here
    console.log("Marking notification as read:", id);
  };

  const markAllAsRead = () => {
    // Mark all notifications as read logic here
    console.log("Marking all notifications as read");
  };

  const filteredNotifications = filterNotifications(notifications, selectedTab, filter);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-xl font-semibold">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground">
                  {unreadCount} unread notification{unreadCount > 1 ? 's' : ''}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <CheckCheck className="h-4 w-4 mr-2" />
              Mark All Read
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Filters */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              All
            </Button>
            <Button
              variant={filter === "unread" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("unread")}
            >
              <Circle className="h-3 w-3 mr-1 fill-current" />
              Unread ({unreadCount})
            </Button>
            <Button
              variant={filter === "read" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("read")}
            >
              <CheckCheck className="h-3 w-3 mr-1" />
              Read
            </Button>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>

        {/* Notification Categories */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="respect">Respects</TabsTrigger>
            <TabsTrigger value="comment">Comments</TabsTrigger>
            <TabsTrigger value="connection">Connections</TabsTrigger>
            <TabsTrigger value="message">Messages</TabsTrigger>
            <TabsTrigger value="article">Articles</TabsTrigger>
            <TabsTrigger value="event">Events</TabsTrigger>
            <TabsTrigger value="collaboration">Collaborations</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedTab} className="mt-6">
            {filteredNotifications.length > 0 ? (
              <div className="space-y-3">
                {filteredNotifications.map((notification) => (
                  <Card
                    key={notification.id}
                    className={`cursor-pointer transition-colors hover:bg-muted/50 ${
                      !notification.isRead ? "border-l-4 border-l-primary bg-primary/5" : ""
                    }`}
                    onClick={() => {
                      markAsRead(notification.id);
                      navigate(notification.actionUrl);
                    }}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={notification.avatar} />
                            <AvatarFallback>
                              {notification.user.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-1">
                            {getNotificationIcon(notification.type)}
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className={`font-medium text-sm ${
                                  !notification.isRead ? "text-primary" : ""
                                }`}>
                                  {notification.title}
                                </h3>
                                {notification.isNew && (
                                  <Badge variant="secondary" className="text-xs">New</Badge>
                                )}
                                {!notification.isRead && (
                                  <div className="h-2 w-2 bg-primary rounded-full" />
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {notification.message}
                              </p>
                              <p className="text-xs text-muted-foreground mt-2">
                                {notification.timestamp}
                              </p>
                            </div>

                            <div className="flex items-center gap-1">
                              {!notification.isRead && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    markAsRead(notification.id);
                                  }}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // Archive notification logic
                                }}
                              >
                                <Archive className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // More options
                                }}
                              >
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          {/* Quick Actions for specific notification types */}
                          {notification.type === "connection" && !notification.isRead && (
                            <div className="flex items-center gap-2 mt-3">
                              <Button size="sm" onClick={(e) => e.stopPropagation()}>
                                Accept
                              </Button>
                              <Button variant="outline" size="sm" onClick={(e) => e.stopPropagation()}>
                                Decline
                              </Button>
                            </div>
                          )}

                          {notification.type === "collaboration" && !notification.isRead && (
                            <div className="flex items-center gap-2 mt-3">
                              <Button size="sm" onClick={(e) => e.stopPropagation()}>
                                View Invitation
                              </Button>
                              <Button variant="outline" size="sm" onClick={(e) => e.stopPropagation()}>
                                Maybe Later
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <BellOff className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No notifications</h3>
                  <p className="text-muted-foreground">
                    {filter === "unread" 
                      ? "You're all caught up! No unread notifications."
                      : selectedTab === "all"
                      ? "You don't have any notifications yet."
                      : `No ${selectedTab} notifications found.`
                    }
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Notification Preferences */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Notification Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-medium">Email Notifications</h4>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span>New connections</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span>Comments on my posts</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>Article recommendations</span>
                  </label>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium">Push Notifications</h4>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span>Direct messages</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span>Collaboration invites</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span>Weekly digest</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button>Save Preferences</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}