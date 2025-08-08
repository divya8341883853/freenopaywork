import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Search,
  Plus,
  MessageCircle,
  Share2,
  Heart,
  BookOpen,
  Users,
  TrendingUp,
  Building,
  Filter,
  MoreHorizontal,
  Bell,
  Settings
} from "lucide-react";
import { FeedManager } from "./FeedManager";
import { PeopleExplorer } from "./PeopleExplorer";
import { ArticleExplorer } from "./ArticleExplorer";
import { ExplorePage } from "./ExplorePage";
import { ProfilePage } from "./ProfilePage";
import { ChatWindow } from "./ChatWindow";
import { CreatePostDialog } from "./CreatePostDialog";
import { NotificationCenter } from "./NotificationCenter";
import { NetworkSettings } from "./NetworkSettings";
import { ActivityTracker } from "./ActivityTracker";

interface NetworkDashboardProps {
  selectedProfile?: string;
  chatWith?: string;
  initialView?: "feed" | "people" | "articles" | "explore" | "notifications" | "settings";
}

export function NetworkDashboard({ selectedProfile, chatWith, initialView = "feed" }: NetworkDashboardProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"feed" | "people" | "articles" | "explore" | "notifications" | "settings">(initialView);
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showChat, setShowChat] = useState(!!chatWith);
  const [chatUser, setChatUser] = useState(chatWith || "");
  const [unreadNotifications, setUnreadNotifications] = useState(3);

  const handleTabChange = (value: string) => {
    setActiveTab(value as "feed" | "people" | "articles" | "explore" | "notifications" | "settings");
  };

  // Mock data for posts
  const mockPosts = [
    {
      id: "1",
      author: {
        name: "Dr. Sarah Chen",
        avatar: "/placeholder.svg",
        title: "Professor of Neuroscience",
        university: "Stanford University"
      },
      content: "Just published our latest research on neural plasticity in aging populations. The findings show remarkable adaptation mechanisms that could inform therapeutic interventions.",
      article: {
        title: "Neural Plasticity in Aging: New Therapeutic Pathways",
        journal: "Nature Neuroscience",
        doi: "10.1038/nn.2024.001"
      },
      timestamp: "2 hours ago",
      interactions: {
        respects: 42,
        comments: 8,
        shares: 12
      },
      tags: ["neuroscience", "aging", "therapy"]
    },
    {
      id: "2",
      author: {
        name: "Prof. Michael Rodriguez",
        avatar: "/placeholder.svg",
        title: "Senior Researcher",
        university: "MIT"
      },
      content: "Looking for collaborators on machine learning applications in drug discovery. Our preliminary results are promising and we're seeking expertise in computational chemistry.",
      timestamp: "4 hours ago",
      interactions: {
        respects: 28,
        comments: 15,
        shares: 6
      },
      tags: ["machine-learning", "drug-discovery", "collaboration"]
    }
  ];

  // Show specific views
  if (selectedProfile) {
    return <ProfilePage userId={selectedProfile} />;
  }

  if (activeTab === "notifications") {
    return (
      <div className="min-h-screen bg-background">
        <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="flex items-center justify-between p-4">
            <Button
              variant="ghost"
              onClick={() => setActiveTab("feed")}
              className="text-sm"
            >
              ← Back to Network
            </Button>
            <h1 className="text-xl font-semibold">Notifications</h1>
            <div></div>
          </div>
        </div>
        <NotificationCenter />
      </div>
    );
  }

  if (activeTab === "settings") {
    return (
      <div className="min-h-screen bg-background">
        <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="flex items-center justify-between p-4">
            <Button
              variant="ghost"
              onClick={() => setActiveTab("feed")}
              className="text-sm"
            >
              ← Back to Network
            </Button>
            <h1 className="text-xl font-semibold">Settings</h1>
            <div></div>
          </div>
        </div>
        <NetworkSettings />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold">Network</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search posts, people, articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setActiveTab("notifications")}
              className="relative"
            >
              <Bell className="h-4 w-4 mr-2" />
              Notifications
              {unreadNotifications > 0 && (
                <Badge variant="destructive" className="absolute -top-2 -right-2 px-1 py-0 text-xs min-w-[1.2rem] h-5">
                  {unreadNotifications}
                </Badge>
              )}
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setActiveTab("settings")}
            >
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button onClick={() => setShowCreatePost(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Post
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Main Content */}
        <div className="flex-1 max-w-4xl mx-auto">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <div className="border-b bg-card/30 sticky top-16 z-30">
              <TabsList className="h-12 w-full justify-start rounded-none bg-transparent border-0">
                <TabsTrigger value="feed" className="h-full">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Feed
                </TabsTrigger>
                <TabsTrigger value="people" className="h-full">
                  <Users className="h-4 w-4 mr-2" />
                  People
                </TabsTrigger>
                <TabsTrigger value="articles" className="h-full">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Articles
                </TabsTrigger>
                <TabsTrigger value="explore" className="h-full">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Explore
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="feed" className="mt-0">
                <FeedManager 
                  onChatUser={(userId) => {
                    setChatUser(userId);
                    setShowChat(true);
                  }}
                />
              </TabsContent>

              <TabsContent value="people" className="mt-0">
                <PeopleExplorer searchTerm={searchTerm} />
              </TabsContent>

              <TabsContent value="articles" className="mt-0">
                <ArticleExplorer searchTerm={searchTerm} />
              </TabsContent>

              <TabsContent value="explore" className="mt-0">
                <ExplorePage />
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Right Sidebar - Hidden for explore tab */}
        {activeTab !== "explore" && (
          <div className="w-80 border-l bg-card/30 p-4">
            <ActivityTracker />
          </div>
        )}
      </div>

      {/* Create Post Dialog */}
      <CreatePostDialog 
        open={showCreatePost}
        onOpenChange={setShowCreatePost}
      />

      {/* Chat Window */}
      {showChat && (
        <ChatWindow
          userName={chatUser}
          onClose={() => setShowChat(false)}
        />
      )}
    </div>
  );
}