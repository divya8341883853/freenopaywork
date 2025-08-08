'use client'

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  X,
  Hash,
  BookOpen,
  MessageCircle,
  Calendar,
  Plus
} from "lucide-react";

interface CreatePostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreatePostDialog({ open, onOpenChange }: CreatePostDialogProps) {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<"research" | "discussion" | "question" | "announcement">("discussion");
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [articleTitle, setArticleTitle] = useState("");
  const [articleJournal, setArticleJournal] = useState("");
  const [articleDoi, setArticleDoi] = useState("");

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = () => {
    // Handle post creation logic here
    console.log("Creating post:", {
      content,
      category,
      tags,
      article: articleTitle ? {
        title: articleTitle,
        journal: articleJournal,
        doi: articleDoi
      } : undefined
    });
    
    // Reset form
    setContent("");
    setCategory("discussion");
    setTags([]);
    setArticleTitle("");
    setArticleJournal("");
    setArticleDoi("");
    onOpenChange(false);
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "research": return <BookOpen className="h-4 w-4" />;
      case "discussion": return <MessageCircle className="h-4 w-4" />;
      case "question": return <Hash className="h-4 w-4" />;
      case "announcement": return <Calendar className="h-4 w-4" />;
      default: return <MessageCircle className="h-4 w-4" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create a New Post</DialogTitle>
          <DialogDescription>
            Share your research, ask questions, or start a discussion with the academic community.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Author Info */}
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold">Your Name</div>
              <div className="text-sm text-muted-foreground">Your Title • Your University</div>
            </div>
          </div>

          {/* Category Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Post Category</label>
            <Select value={category} onValueChange={(value: any) => setCategory(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="research">
                  <div className="flex items-center">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Research Publication
                  </div>
                </SelectItem>
                <SelectItem value="discussion">
                  <div className="flex items-center">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Discussion
                  </div>
                </SelectItem>
                <SelectItem value="question">
                  <div className="flex items-center">
                    <Hash className="h-4 w-4 mr-2" />
                    Question
                  </div>
                </SelectItem>
                <SelectItem value="announcement">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    Announcement
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Content */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Post Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your thoughts, research findings, or questions..."
              className="w-full min-h-[120px] p-3 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {/* Article Link (for research posts) */}
          {category === "research" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Link to Publication</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input
                  placeholder="Article title"
                  value={articleTitle}
                  onChange={(e) => setArticleTitle(e.target.value)}
                />
                <Input
                  placeholder="Journal name"
                  value={articleJournal}
                  onChange={(e) => setArticleJournal(e.target.value)}
                />
                <Input
                  placeholder="DOI (optional)"
                  value={articleDoi}
                  onChange={(e) => setArticleDoi(e.target.value)}
                />
              </CardContent>
            </Card>
          )}

          {/* Tags */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Tags</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="cursor-pointer">
                  #{tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add a tag"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
              />
              <Button variant="outline" size="sm" onClick={handleAddTag}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!content.trim()}>
            Create Post
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
