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
import { toast } from "sonner";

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
      content: "Looking for collaborators on machine learning applications in drug discovery. Our preliminary results are promising and we're seeking expertise in computational chemistry. If anyone is interested or knows someone who might be, please reach out!",
      timestamp: "4 hours ago",
      interactions: {
        respects: 28,
        comments: 15,
        shares: 6
      },
      tags: ["machine-learning", "drug-discovery", "collaboration"],
      isPinned: false,
      isFollowing: false,
      category: "question"
    },
    {
      id: "3",
      author: {
        name: "Dr. Emily Johnson",
        avatar: "/placeholder.svg", 
        title: "Research Scientist",
        university: "Harvard Medical School"
      },
      content: "Excited to announce our upcoming symposium on 'Future of Personalized Medicine' happening next month. We'll have leading experts discussing breakthrough technologies and their clinical applications. Registration opens tomorrow!",
      timestamp: "1 day ago",
      interactions: {
        respects: 67,
        comments: 23,
        shares: 34
      },
      tags: ["personalized-medicine", "symposium", "healthcare"],
      isPinned: false,
      isFollowing: true,
      category: "announcement"
    },
    {
      id: "4",
      author: {
        name: "Prof. David Kim",
        avatar: "/placeholder.svg",
        title: "Associate Professor",
        university: "UC Berkeley"
      },
      content: "Interesting discussion happening in the quantum computing community about error correction algorithms. What are your thoughts on the trade-offs between different approaches? I've been exploring topological qubits lately.",
      timestamp: "2 days ago",
      interactions: {
        respects: 19,
        comments: 11,
        shares: 4
      },
      tags: ["quantum-computing", "algorithms", "physics"],
      isPinned: false,
      isFollowing: false,
      category: "discussion"
    }
  ]);

  const [filteredPosts, setFilteredPosts] = useState<FeedPost[]>(posts);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hiddenPosts, setHiddenPosts] = useState<string[]>([]);
  const [followingOnly, setFollowingOnly] = useState(false);

  // Filter and sort posts
  useEffect(() => {
    let filtered = posts.filter(post => !hiddenPosts.includes(post.id));

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.author.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply category filter
    if (activeFilter !== "all") {
      filtered = filtered.filter(post => post.category === activeFilter);
    }

    // Apply following filter
    if (followingOnly) {
      filtered = filtered.filter(post => post.isFollowing);
    }

    // Sort posts
    filtered.sort((a, b) => {
      // Pinned posts always come first
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;

      switch (sortBy) {
        case "recent":
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        case "popular":
          return (b.interactions.respects + b.interactions.comments) - 
                 (a.interactions.respects + a.interactions.comments);
        case "discussed":
          return b.interactions.comments - a.interactions.comments;
        default:
          return 0;
      }
    });

    setFilteredPosts(filtered);
  }, [posts, searchTerm, activeFilter, sortBy, followingOnly, hiddenPosts]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Feed refreshed");
    }, 1000);
  }, []);

  const handlePinPost = (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId ? { ...post, isPinned: !post.isPinned } : post
    ));
    toast.success("Post pin status updated");
  };

  const handleHidePost = (postId: string) => {
    setHiddenPosts([...hiddenPosts, postId]);
    toast.success("Post hidden from feed");
  };

  const handleFollowUser = (postId: string) => {
    setPosts(posts.map(post =>
      post.id === postId ? { ...post, isFollowing: !post.isFollowing } : post
    ));
    const post = posts.find(p => p.id === postId);
    toast.success(post?.isFollowing ? "Unfollowed user" : "Following user");
  };

  const getFilterBadgeCount = (filter: string) => {
    if (filter === "all") return posts.length;
    return posts.filter(post => post.category === filter).length;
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