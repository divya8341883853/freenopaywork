import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Bell,
  Heart,
  MessageCircle,
  UserPlus,
  Share2,
  Award,
  BookOpen,
  Calendar,
  Settings,
  Check,
  X,
  Archive,
  MoreHorizontal
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface Notification {
  id: string;
  type: "respect" | "comment" | "connection" | "share" | "mention" | "article" | "event";
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  avatar?: string;
  actionUrl?: string;
  metadata?: any;
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "respect",
      title: "Dr. Sarah Chen respected your post",
      description: "Your research on neural plasticity gained respect from a colleague",
      timestamp: "2 hours ago",
      isRead: false,
      avatar: "/placeholder.svg",
      actionUrl: "/network/post/1"
    },
    {
      id: "2",
      type: "comment",
      title: "New comment on your article",
      description: "Prof. Michael Rodriguez commented: 'This is groundbreaking research!'",
      timestamp: "4 hours ago",
      isRead: false,
      avatar: "/placeholder.svg",
      actionUrl: "/network/post/2"
    },
    {
      id: "3",
      type: "connection",
      title: "Connection request from Dr. Emily Johnson",
      description: "Researcher at Harvard Medical School wants to connect",
      timestamp: "1 day ago",
      isRead: true,
      avatar: "/placeholder.svg",
      metadata: { userId: "3", name: "Dr. Emily Johnson" }
    },
    {
      id: "4",
      type: "share",
      title: "Your article was shared",
      description: "Prof. David Kim shared your research with their network",
      timestamp: "2 days ago",
      isRead: true,
      avatar: "/placeholder.svg",
      actionUrl: "/network/article/1"
    },
    {
      id: "5",
      type: "mention",
      title: "You were mentioned in a post",
      description: "Dr. Lisa Wang mentioned you in a discussion about gene editing",
      timestamp: "3 days ago",
      isRead: true,
      avatar: "/placeholder.svg",
      actionUrl: "/network/post/5"
    },
    {
      id: "6",
      type: "article",
      title: "New article in your field",
      description: "Latest research in Neuroscience: 'Brain-Computer Interfaces'",
      timestamp: "1 week ago",
      isRead: true,
      actionUrl: "/network/article/2"
    },
    {
      id: "7",
      type: "event",
      title: "Upcoming conference reminder",
      description: "International Neuroscience Conference starts in 2 days",
      timestamp: "1 week ago",
      isRead: true,
      actionUrl: "/events/conference-2024"
    }
  ]);

  const [filter, setFilter] = useState("all");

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
      case "mention":
        return <Award className="h-4 w-4 text-orange-500" />;
      case "article":
        return <BookOpen className="h-4 w-4 text-indigo-500" />;
      case "event":
        return <Calendar className="h-4 w-4 text-pink-500" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, isRead: true } : notif
    ));
    toast.success("Notification marked as read");
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, isRead: true })));
    toast.success("All notifications marked as read");
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
    toast.success("Notification deleted");
  };

  const handleConnectionAction = (id: string, action: "accept" | "decline", name: string) => {
    if (action === "accept") {
      toast.success(`Connection request from ${name} accepted`);
    } else {
      toast.success(`Connection request from ${name} declined`);
    }
    deleteNotification(id);
  };

  const filteredNotifications = notifications.filter(notif => {
    if (filter === "all") return true;
    if (filter === "unread") return !notif.isRead;
    return notif.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-semibold">Notifications</h1>
          {unreadCount > 0 && (
            <Badge variant="destructive">{unreadCount} new</Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            <Check className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Tabs value={filter} onValueChange={setFilter} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="unread">
            Unread {unreadCount > 0 && `(${unreadCount})`}
          </TabsTrigger>
          <TabsTrigger value="connection">Connections</TabsTrigger>
          <TabsTrigger value="comment">Comments</TabsTrigger>
          <TabsTrigger value="respect">Respects</TabsTrigger>
        </TabsList>

        <TabsContent value={filter} className="mt-6">
          <Card>
            <CardContent className="p-0">
              <ScrollArea className="h-[600px]">
                {filteredNotifications.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No notifications found</p>
                  </div>
                ) : (
                  <div className="divide-y">
                    {filteredNotifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 hover:bg-muted/50 transition-colors ${
                          !notification.isRead ? "bg-blue-50/50" : ""
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <div className="flex-shrink-0 mt-1">
                            {getNotificationIcon(notification.type)}
                          </div>

                          {/* Avatar */}
                          {notification.avatar && (
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={notification.avatar} />
                              <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                          )}

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="font-medium text-sm">
                                  {notification.title}
                                  {!notification.isRead && (
                                    <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>
                                  )}
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {notification.description}
                                </p>
                                <p className="text-xs text-muted-foreground mt-2">
                                  {notification.timestamp}
                                </p>
                              </div>

                              {/* Actions */}
                              <div className="flex items-center gap-2">
                                {notification.type === "connection" && !notification.isRead && (
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      onClick={() => handleConnectionAction(notification.id, "accept", notification.metadata?.name)}
                                    >
                                      <Check className="h-3 w-3 mr-1" />
                                      Accept
                                    </Button>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleConnectionAction(notification.id, "decline", notification.metadata?.name)}
                                    >
                                      <X className="h-3 w-3 mr-1" />
                                      Decline
                                    </Button>
                                  </div>
                                )}

                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent>
                                    {!notification.isRead && (
                                      <DropdownMenuItem onClick={() => markAsRead(notification.id)}>
                                        <Check className="h-4 w-4 mr-2" />
                                        Mark as Read
                                      </DropdownMenuItem>
                                    )}
                                    <DropdownMenuItem onClick={() => deleteNotification(notification.id)}>
                                      <X className="h-4 w-4 mr-2" />
                                      Delete
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <Archive className="h-4 w-4 mr-2" />
                                      Archive
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </div>

                            {/* Action Button */}
                            {notification.actionUrl && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="mt-3"
                                onClick={() => {
                                  markAsRead(notification.id);
                                  window.location.href = notification.actionUrl!;
                                }}
                              >
                                View Details
                              </Button>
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
        </TabsContent>
      </Tabs>
    </div>
  );
}