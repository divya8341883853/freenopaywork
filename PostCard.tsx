import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  ExternalLink,
  BookOpen,
  Send,
  Award
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface Post {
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
}

interface PostCardProps {
  post: Post;
  onChatUser: (userId: string) => void;
}

export function PostCard({ post, onChatUser }: PostCardProps) {
  const [isRespected, setIsRespected] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [comments] = useState([
    {
      id: "1",
      author: "Dr. Johnson",
      content: "This is fascinating research! Have you considered the implications for clinical applications?",
      timestamp: "1h ago"
    },
    {
      id: "2", 
      author: "Prof. Williams",
      content: "Great work! I'd love to collaborate on a follow-up study.",
      timestamp: "30m ago"
    }
  ]);

  const handleRespect = () => {
    setIsRespected(!isRespected);
    toast.success(isRespected ? "Respect removed" : "Respect given");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`Check out this research by ${post.author.name}: ${post.content}`);
    toast.success("Post shared to clipboard");
  };

  const handleComment = () => {
    if (newComment.trim()) {
      toast.success("Comment added");
      setNewComment("");
    }
  };

  const handleMessage = () => {
    onChatUser(post.author.name);
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 cursor-pointer" onClick={() => window.location.href = `/researcher-dashboard/network/profile/${post.id}`}>
              <AvatarImage src={post.author.avatar} />
              <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold cursor-pointer hover:text-primary" onClick={() => window.location.href = `/researcher-dashboard/network/profile/${post.id}`}>
                {post.author.name}
              </h3>
              <p className="text-sm text-muted-foreground">{post.author.title}</p>
              <p className="text-xs text-muted-foreground">{post.author.university} • {post.timestamp}</p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={handleMessage}>
                <MessageCircle className="h-4 w-4 mr-2" />
                Send Message
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ExternalLink className="h-4 w-4 mr-2" />
                View Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share2 className="h-4 w-4 mr-2" />
                Copy Link
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Post Content */}
        <p className="text-sm leading-relaxed">{post.content}</p>

        {/* Article Attachment */}
        {post.article && (
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm mb-1">{post.article.title}</h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    Published in {post.article.journal}
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      DOI: {post.article.doi}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Read
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground">
                #{tag}
              </Badge>
            ))}
          </div>
        )}

        <Separator />

        {/* Interaction Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRespect}
              className={`gap-2 ${isRespected ? 'text-red-500' : ''}`}
            >
              <Award className={`h-4 w-4 ${isRespected ? 'fill-current' : ''}`} />
              Respect ({post.interactions.respects + (isRespected ? 1 : 0)})
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowComments(!showComments)}
              className="gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              Comment ({post.interactions.comments})
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleShare}
              className="gap-2"
            >
              <Share2 className="h-4 w-4" />
              Share ({post.interactions.shares})
            </Button>
          </div>

          <Button variant="outline" size="sm" onClick={handleMessage}>
            <Send className="h-4 w-4 mr-2" />
            Message
          </Button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="space-y-4 pt-4 border-t">
            {/* Existing Comments */}
            <div className="space-y-3">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{comment.author[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 bg-muted/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                    </div>
                    <p className="text-sm">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback>DK</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-2">
                <Textarea
                  placeholder="Write a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="min-h-[80px] resize-none"
                />
                <div className="flex justify-end">
                  <Button size="sm" onClick={handleComment}>
                    <Send className="h-3 w-3 mr-2" />
                    Comment
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
