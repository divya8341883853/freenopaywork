import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Send,
  BookOpen,
  Calendar,
  MapPin,
  Users,
  ThumbsUp
} from "lucide-react";

export function PostDetailPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [newComment, setNewComment] = useState("");
  const [respects, setRespects] = useState(42);
  const [hasRespected, setHasRespected] = useState(false);

  // Mock post data
  const post = {
    id: postId,
    author: {
      name: "Dr. Sarah Chen",
      avatar: "/placeholder.svg",
      title: "Professor of Neuroscience",
      university: "Stanford University",
      location: "Stanford, CA",
      connections: 1240
    },
    content: "Just published our latest research on neural plasticity in aging populations. The findings show remarkable adaptation mechanisms that could inform therapeutic interventions. Our study followed 500 participants over 5 years and revealed fascinating insights into how the brain compensates for age-related changes.\n\nKey findings:\n- Increased bilateral activation in frontal regions\n- Enhanced connectivity between hippocampus and prefrontal cortex\n- Novel therapeutic targets identified\n\nLooking forward to collaborating with researchers working on similar topics!",
    article: {
      title: "Neural Plasticity in Aging: New Therapeutic Pathways",
      journal: "Nature Neuroscience",
      doi: "10.1038/nn.2024.001",
      abstract: "This comprehensive study examines neural plasticity mechanisms in aging populations through longitudinal neuroimaging and behavioral assessments...",
      publicationDate: "March 15, 2024"
    },
    timestamp: "2 hours ago",
    interactions: {
      respects: respects,
      comments: 15,
      shares: 12
    },
    tags: ["neuroscience", "aging", "therapy", "plasticity"]
  };

  const comments = [
    {
      id: "1",
      author: {
        name: "Prof. Michael Rodriguez",
        avatar: "/placeholder.svg",
        title: "Senior Researcher, MIT"
      },
      content: "Fascinating work, Sarah! The bilateral activation findings are particularly interesting. Have you considered exploring the role of cognitive reserve in these mechanisms?",
      timestamp: "1 hour ago",
      respects: 8
    },
    {
      id: "2",
      author: {
        name: "Dr. Emily Watson",
        avatar: "/placeholder.svg",
        title: "Neuroscientist, Harvard Medical School"
      },
      content: "This aligns perfectly with our recent findings on compensatory mechanisms. Would love to discuss potential collaboration opportunities.",
      timestamp: "45 minutes ago",
      respects: 5
    },
    {
      id: "3",
      author: {
        name: "Dr. James Park",
        avatar: "/placeholder.svg",
        title: "Clinical Researcher, Johns Hopkins"
      },
      content: "The therapeutic implications are promising. Are you planning any clinical trials based on these findings?",
      timestamp: "30 minutes ago",
      respects: 3
    }
  ];

  const handleRespect = () => {
    if (hasRespected) {
      setRespects(respects - 1);
      setHasRespected(false);
    } else {
      setRespects(respects + 1);
      setHasRespected(true);
    }
  };

  const handleComment = () => {
    if (newComment.trim()) {
      // Add comment logic here
      setNewComment("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="flex items-center gap-4 p-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold">Post</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Main Post Card */}
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={post.author.avatar} />
                <AvatarFallback>{post.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{post.author.name}</h3>
                    <p className="text-muted-foreground">{post.author.title}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {post.author.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {post.author.connections} connections
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.timestamp}
                      </span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Post Content */}
            <div className="prose max-w-none">
              <p className="whitespace-pre-wrap text-foreground">{post.content}</p>
            </div>

            {/* Associated Article */}
            {post.article && (
              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-primary mt-1" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-2">{post.article.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{post.article.journal} • {post.article.publicationDate}</p>
                      <p className="text-sm mb-3">{post.article.abstract}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{post.article.doi}</Badge>
                        <Button size="sm" variant="outline">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Read Full Article
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                  #{tag}
                </Badge>
              ))}
            </div>

            <Separator />

            {/* Interaction Stats */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{respects} respects</span>
              <span>{post.interactions.comments} comments • {post.interactions.shares} shares</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRespect}
                className={hasRespected ? "text-primary" : ""}
              >
                <ThumbsUp className={`h-4 w-4 mr-2 ${hasRespected ? "fill-current" : ""}`} />
                Respect
              </Button>
              <Button variant="ghost" size="sm">
                <MessageCircle className="h-4 w-4 mr-2" />
                Comment
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Comments ({comments.length})</h3>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Add Comment */}
            <div className="flex gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>DK</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-3">
                <Textarea
                  placeholder="Write a thoughtful comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="min-h-[80px]"
                />
                <div className="flex justify-end">
                  <Button onClick={handleComment} disabled={!newComment.trim()}>
                    <Send className="h-4 w-4 mr-2" />
                    Comment
                  </Button>
                </div>
              </div>
            </div>

            <Separator />

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={comment.author.avatar} />
                    <AvatarFallback>{comment.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="bg-muted/50 rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-sm">{comment.author.name}</span>
                        <span className="text-xs text-muted-foreground">{comment.author.title}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                      </div>
                      <p className="text-sm">{comment.content}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        <ThumbsUp className="h-3 w-3 mr-1" />
                        Respect ({comment.respects})
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 text-xs">
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}