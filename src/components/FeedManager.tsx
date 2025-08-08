'use client'

import { useState, useCallback, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  TrendingUp,
  Filter,
  RefreshCw,
  BookOpen,
  Users,
  MessageCircle,
  Settings,
  Eye,
  EyeOff,
  Pin,
  Archive,
  MoreHorizontal,
  Calendar,
  Clock,
  Hash
} from "lucide-react";
import { PostCard } from "./PostCard";
import { CreatePostDialog } from "./CreatePostDialog";

interface FeedPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    title: string;
    university: string;
  };
  content: string;
  article?: {
    title: string;
    journal: string;
    doi: string;
  };
  timestamp: string;
  interactions: {
    respects: number;
    comments: number;
    shares: number;
  };
  tags: string[];
  isPinned?: boolean;
  isFollowing?: boolean;
  category: "research" | "discussion" | "question" | "announcement";
}

interface FeedManagerProps {
  onChatUser: (userId: string) => void;
}

export function FeedManager({ onChatUser }: FeedManagerProps) {
  const [posts, setPosts] = useState<FeedPost[]>([
    {
      id: "1",
      author: {
        name: "Dr. Sarah Chen",
        avatar: "/placeholder.svg",
        title: "Professor of Neuroscience",
        university: "Stanford University"
      },
      content: "Just published our latest research on neural plasticity in aging populations. The findings show remarkable adaptation mechanisms that could inform therapeutic interventions. Looking forward to collaborating with researchers working on similar topics!",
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
      tags: ["neuroscience", "aging", "therapy"],
      isPinned: true,
      isFollowing: true,
      category: "research"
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
      tags: ["machine-learning", "drug-discovery", "collaboration"],
      category: "discussion"
    },
    {
      id: "3",
      author: {
        name: "Dr. Emily Johnson",
        avatar: "/placeholder.svg",
        title: "Postdoctoral Fellow",
        university: "Harvard University"
      },
      content: "Has anyone worked with CRISPR-Cas9 in primary human cells? I'm encountering some efficiency issues and would love to discuss optimization strategies.",
      timestamp: "6 hours ago",
      interactions: {
        respects: 15,
        comments: 23,
        shares: 4
      },
      tags: ["CRISPR", "gene-editing", "primary-cells"],
      category: "question"
    },
    {
      id: "4",
      author: {
        name: "Dr. Lisa Wang",
        avatar: "/placeholder.svg",
        title: "Associate Professor",
        university: "Johns Hopkins"
      },
      content: "Excited to announce that our lab will be hosting the 2024 Neuroscience Symposium next month. Early bird registration is now open!",
      timestamp: "1 day ago",
      interactions: {
        respects: 67,
        comments: 12,
        shares: 18
      },
      tags: ["conference", "neuroscience", "symposium"],
      category: "announcement"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [activeFilter, setActiveFilter] = useState("all");
  const [followingOnly, setFollowingOnly] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hiddenPosts, setHiddenPosts] = useState<string[]>([]);

  // Filter and sort posts
  const filteredPosts = posts
    .filter(post => !hiddenPosts.includes(post.id))
    .filter(post => {
      if (followingOnly && !post.isFollowing) return false;
      if (activeFilter !== "all" && post.category !== activeFilter) return false;
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          post.content.toLowerCase().includes(searchLower) ||
          post.author.name.toLowerCase().includes(searchLower) ||
          post.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
          (post.article?.title.toLowerCase().includes(searchLower))
        );
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "popular":
          return b.interactions.respects - a.interactions.respects;
        case "discussed":
          return b.interactions.comments - a.interactions.comments;
        case "recent":
        default:
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      }
    });

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  }, []);

  const handlePinPost = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId ? { ...post, isPinned: !post.isPinned } : post
    ));
  };

  const handleHidePost = (postId: string) => {
    setHiddenPosts(prev => [...prev, postId]);
  };

  const handleFollowUser = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId ? { ...post, isFollowing: !post.isFollowing } : post
    ));
  };

  const getFilterBadgeCount = (filter: string) => {
    return posts.filter(post => {
      if (filter === "all") return true;
      return post.category === filter;
    }).length;
  };

  return (
    <div className="space-y-6">
      {/* Feed Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Your Feed</CardTitle>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFollowingOnly(!followingOnly)}
                className={followingOnly ? "bg-primary text-primary-foreground" : ""}
              >
                <Users className="h-4 w-4 mr-2" />
                Following Only
              </Button>
              <Button size="sm" onClick={() => setShowCreatePost(true)}>
                <MessageCircle className="h-4 w-4 mr-2" />
                Create Post
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <Input
                placeholder="Search posts, authors, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    Most Recent
                  </div>
                </SelectItem>
                <SelectItem value="popular">
                  <div className="flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Most Popular
                  </div>
                </SelectItem>
                <SelectItem value="discussed">
                  <div className="flex items-center">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Most Discussed
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Filter Tabs */}
      <Tabs value={activeFilter} onValueChange={setActiveFilter}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all" className="flex items-center gap-2">
            All
            <Badge variant="secondary" className="text-xs">
              {getFilterBadgeCount("all")}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="research" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Research
            <Badge variant="secondary" className="text-xs">
              {getFilterBadgeCount("research")}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="discussion" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            Discussion
            <Badge variant="secondary" className="text-xs">
              {getFilterBadgeCount("discussion")}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="question" className="flex items-center gap-2">
            <Hash className="h-4 w-4" />
            Questions
            <Badge variant="secondary" className="text-xs">
              {getFilterBadgeCount("question")}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="announcement" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Announcements
            <Badge variant="secondary" className="text-xs">
              {getFilterBadgeCount("announcement")}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeFilter} className="mt-6">
          {/* Feed Stats */}
          <div className="mb-4 text-sm text-muted-foreground">
            Showing {filteredPosts.length} posts
            {followingOnly && " from people you follow"}
            {searchTerm && ` matching "${searchTerm}"`}
          </div>

          {/* Posts */}
          <div className="space-y-4">
            {filteredPosts.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-medium mb-2">No posts found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your filters or search terms.
                  </p>
                  <Button onClick={() => setShowCreatePost(true)}>
                    Create the first post
                  </Button>
                </CardContent>
              </Card>
            ) : (
              filteredPosts.map((post) => (
                <div key={post.id} className="relative">
                  {/* Pin indicator */}
                  {post.isPinned && (
                    <div className="absolute top-2 right-2 z-10">
                      <Badge variant="secondary" className="text-xs">
                        <Pin className="h-3 w-3 mr-1" />
                        Pinned
                      </Badge>
                    </div>
                  )}

                  {/* Post card with additional controls */}
                  <div className="relative group">
                    <PostCard
                      post={post}
                      onChatUser={onChatUser}
                    />
                    
                    {/* Hover controls */}
                    <div className="absolute top-4 right-12 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="bg-background/80 backdrop-blur-sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handlePinPost(post.id)}>
                            <Pin className="h-4 w-4 mr-2" />
                            {post.isPinned ? "Unpin" : "Pin"} Post
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleFollowUser(post.id)}>
                            <Users className="h-4 w-4 mr-2" />
                            {post.isFollowing ? "Unfollow" : "Follow"} Author
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleHidePost(post.id)}>
                            <EyeOff className="h-4 w-4 mr-2" />
                            Hide Post
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Archive className="h-4 w-4 mr-2" />
                            Save for Later
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Load More */}
          {filteredPosts.length > 0 && (
            <div className="text-center mt-8">
              <Button variant="outline">
                Load More Posts
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Hidden Posts Recovery */}
      {hiddenPosts.length > 0 && (
        <Card className="border-dashed">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                {hiddenPosts.length} post{hiddenPosts.length > 1 ? 's' : ''} hidden
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setHiddenPosts([])}
              >
                <Eye className="h-4 w-4 mr-2" />
                Restore All
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Create Post Dialog */}
      <CreatePostDialog
        open={showCreatePost}
        onOpenChange={setShowCreatePost}
      />
    </div>
  );
}
