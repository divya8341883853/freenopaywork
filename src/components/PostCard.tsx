'use client'

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  MessageCircle,
  Share2,
  ExternalLink,
  BookOpen,
  UserPlus
} from "lucide-react";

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
  isPinned?: boolean;
  isFollowing?: boolean;
  category: "research" | "discussion" | "question" | "announcement";
}

interface PostCardProps {
  post: Post;
  onChatUser: (userId: string) => void;
}

export function PostCard({ post, onChatUser }: PostCardProps) {
  const [isRespected, setIsRespected] = useState(false);
  const [isFollowing, setIsFollowing] = useState(post.isFollowing || false);

  const handleRespect = () => {
    setIsRespected(!isRespected);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleChat = () => {
    onChatUser(post.author.name);
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        {/* Author Info */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={post.author.avatar} />
              <AvatarFallback>
                {post.author.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold">{post.author.name}</div>
              <div className="text-sm text-muted-foreground">
                {post.author.title} • {post.author.university}
              </div>
              <div className="text-xs text-muted-foreground">{post.timestamp}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={isFollowing ? "outline" : "ghost"}
              size="sm"
              onClick={handleFollow}
            >
              <UserPlus className="h-4 w-4 mr-1" />
              {isFollowing ? "Following" : "Follow"}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleChat}>
              <MessageCircle className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="mb-4">
          <p className="text-sm leading-relaxed">{post.content}</p>
        </div>

        {/* Article Link */}
        {post.article && (
          <div className="mb-4 p-3 bg-muted/50 rounded-lg">
            <div className="flex items-start gap-3">
              <BookOpen className="h-5 w-5 text-primary mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-sm">{post.article.title}</h4>
                <p className="text-xs text-muted-foreground">{post.article.journal}</p>
                <p className="text-xs text-muted-foreground">DOI: {post.article.doi}</p>
              </div>
              <Button variant="ghost" size="sm">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              #{tag}
            </Badge>
          ))}
        </div>

        {/* Interactions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRespect}
              className={isRespected ? "text-red-500" : ""}
            >
              <Heart className={`h-4 w-4 mr-2 ${isRespected ? "fill-current" : ""}`} />
              {post.interactions.respects + (isRespected ? 1 : 0)}
            </Button>
            <Button variant="ghost" size="sm">
              <MessageCircle className="h-4 w-4 mr-2" />
              {post.interactions.comments}
            </Button>
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              {post.interactions.shares}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
