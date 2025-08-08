import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Image,
  FileText,
  Link,
  MessageCircle,
  BookOpen,
  X,
  Plus,
  Upload
} from "lucide-react";
import { toast } from "sonner";

interface CreatePostDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreatePostDialog({ open, onOpenChange }: CreatePostDialogProps) {
  const [postType, setPostType] = useState("general");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [articleTitle, setArticleTitle] = useState("");
  const [articleJournal, setArticleJournal] = useState("");
  const [articleDoi, setArticleDoi] = useState("");
  const [questionTitle, setQuestionTitle] = useState("");
  const [questionDetails, setQuestionDetails] = useState("");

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
    if (!content.trim()) {
      toast.error("Please add some content to your post");
      return;
    }

    // Simulate post creation
    toast.success("Post created successfully!");
    
    // Reset form
    setContent("");
    setTags([]);
    setNewTag("");
    setArticleTitle("");
    setArticleJournal("");
    setArticleDoi("");
    setQuestionTitle("");
    setQuestionDetails("");
    setPostType("general");
    
    onOpenChange(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddTag();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Post</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Author Info */}
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback>DK</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">Divakar Kumar</p>
              <p className="text-sm text-muted-foreground">Researcher at Scholar Bench</p>
            </div>
          </div>

          {/* Post Type Tabs */}
          <Tabs value={postType} onValueChange={setPostType}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="general" className="gap-2">
                <MessageCircle className="h-4 w-4" />
                General Post
              </TabsTrigger>
              <TabsTrigger value="article" className="gap-2">
                <BookOpen className="h-4 w-4" />
                Share Article
              </TabsTrigger>
              <TabsTrigger value="question" className="gap-2">
                <FileText className="h-4 w-4" />
                Ask Question
              </TabsTrigger>
            </TabsList>

            <TabsContent value="general" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="content">What's on your mind?</Label>
                <Textarea
                  id="content"
                  placeholder="Share your thoughts, research updates, or start a discussion..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="min-h-[120px] resize-none"
                />
              </div>
            </TabsContent>

            <TabsContent value="article" className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="article-title">Article Title</Label>
                  <Input
                    id="article-title"
                    placeholder="Enter the title of your published article"
                    value={articleTitle}
                    onChange={(e) => setArticleTitle(e.target.value)}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="journal">Journal</Label>
                    <Input
                      id="journal"
                      placeholder="e.g., Nature, Science"
                      value={articleJournal}
                      onChange={(e) => setArticleJournal(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="doi">DOI</Label>
                    <Input
                      id="doi"
                      placeholder="10.1000/journal.xxxx"
                      value={articleDoi}
                      onChange={(e) => setArticleDoi(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="article-content">Share your insights</Label>
                  <Textarea
                    id="article-content"
                    placeholder="Tell the community about your research, key findings, or implications..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[100px] resize-none"
                  />
                </div>

                {/* Article Preview */}
                {(articleTitle || articleJournal) && (
                  <Card className="bg-muted/50">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm mb-1">
                            {articleTitle || "Article Title"}
                          </h4>
                          <p className="text-xs text-muted-foreground mb-2">
                            {articleJournal ? `Published in ${articleJournal}` : "Journal Name"}
                          </p>
                          {articleDoi && (
                            <Badge variant="outline" className="text-xs">
                              DOI: {articleDoi}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="question" className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="question-title">Question Title</Label>
                  <Input
                    id="question-title"
                    placeholder="What would you like to ask the community?"
                    value={questionTitle}
                    onChange={(e) => setQuestionTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="question-details">Question Details</Label>
                  <Textarea
                    id="question-details"
                    placeholder="Provide more context, background, or specific details about your question..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[120px] resize-none"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          {/* Tags */}
          <div className="space-y-3">
            <Label>Tags</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="gap-1">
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
                placeholder="Add tags (e.g., neuroscience, AI, methodology)"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleAddTag}
                disabled={!newTag.trim()}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Media Attachments */}
          <div className="space-y-3">
            <Label>Attachments</Label>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Image className="h-4 w-4 mr-2" />
                Image
              </Button>
              <Button variant="outline" size="sm">
                <FileText className="h-4 w-4 mr-2" />
                Document
              </Button>
              <Button variant="outline" size="sm">
                <Link className="h-4 w-4 mr-2" />
                Link
              </Button>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="space-y-2">
            <Label htmlFor="visibility">Visibility</Label>
            <Select defaultValue="public">
              <SelectTrigger>
                <SelectValue placeholder="Who can see this post?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public - Anyone can see</SelectItem>
                <SelectItem value="connections">Connections Only</SelectItem>
                <SelectItem value="followers">Followers Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {postType === "question" ? "Ask Question" : 
               postType === "article" ? "Share Article" : "Post"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}