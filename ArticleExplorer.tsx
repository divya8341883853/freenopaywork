import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Filter,
  BookOpen,
  ExternalLink,
  Download,
  Star,
  MessageCircle,
  Share2,
  Calendar,
  TrendingUp,
  Award,
  Eye
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

interface ArticleExplorerProps {
  searchTerm: string;
}

export function ArticleExplorer({ searchTerm }: ArticleExplorerProps) {
  const [filterJournal, setFilterJournal] = useState("");
  const [filterField, setFilterField] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [savedArticles, setSavedArticles] = useState<string[]>([]);

  const mockArticles = [
    {
      id: "1",
      title: "Neural Plasticity in Aging: New Therapeutic Pathways for Cognitive Enhancement",
      authors: ["Dr. Sarah Chen", "Prof. Michael Rodriguez", "Dr. Emily Johnson"],
      journal: "Nature Neuroscience",
      publishDate: "2024-01-15",
      doi: "10.1038/nn.2024.001",
      abstract: "This comprehensive study examines neural plasticity mechanisms in aging populations and identifies novel therapeutic targets for cognitive enhancement. Our findings reveal previously unknown pathways that could revolutionize treatment approaches for age-related cognitive decline.",
      keywords: ["neuroscience", "aging", "plasticity", "therapy", "cognition"],
      citations: 156,
      downloads: 2847,
      impact: 8.9,
      openAccess: true,
      field: "Neuroscience",
      trending: true
    },
    {
      id: "2",
      title: "Machine Learning Applications in Drug Discovery: A Comprehensive Analysis",
      authors: ["Prof. Michael Rodriguez", "Dr. Lisa Wang", "Dr. David Kim"],
      journal: "Science",
      publishDate: "2024-01-10",
      doi: "10.1126/science.2024.002",
      abstract: "We present a systematic analysis of machine learning applications in pharmaceutical research, demonstrating significant improvements in drug discovery timelines and success rates through AI-driven approaches.",
      keywords: ["machine-learning", "drug-discovery", "AI", "pharmaceutical", "computational"],
      citations: 89,
      downloads: 1923,
      impact: 9.2,
      openAccess: false,
      field: "Computer Science",
      trending: true
    },
    {
      id: "3",
      title: "CRISPR-Cas9 Gene Editing in Rare Disease Treatment: Clinical Trial Results",
      authors: ["Dr. Lisa Wang", "Dr. Emily Johnson", "Prof. David Kim"],
      journal: "Cell",
      publishDate: "2023-12-20",
      doi: "10.1016/j.cell.2023.003",
      abstract: "Results from our Phase II clinical trial demonstrate the safety and efficacy of CRISPR-Cas9 gene editing in treating rare genetic disorders, opening new avenues for personalized medicine.",
      keywords: ["CRISPR", "gene-editing", "rare-diseases", "clinical-trial", "personalized-medicine"],
      citations: 234,
      downloads: 3456,
      impact: 8.7,
      openAccess: true,
      field: "Biology",
      trending: false
    },
    {
      id: "4",
      title: "Quantum Computing Applications in Cryptography: Security Implications",
      authors: ["Prof. David Kim", "Dr. Sarah Chen"],
      journal: "Physical Review Letters",
      publishDate: "2023-11-30",
      doi: "10.1103/PhysRevLett.2023.004",
      abstract: "This paper explores the implications of quantum computing advancements on current cryptographic systems and proposes quantum-resistant encryption methods for future cybersecurity.",
      keywords: ["quantum-computing", "cryptography", "security", "encryption", "quantum-resistant"],
      citations: 167,
      downloads: 2134,
      impact: 7.8,
      openAccess: false,
      field: "Physics",
      trending: false
    }
  ];

  const filteredArticles = mockArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         article.authors.some(author => author.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesJournal = !filterJournal || article.journal.includes(filterJournal);
    const matchesField = !filterField || article.field === filterField;
    
    return matchesSearch && matchesJournal && matchesField;
  });

  const sortedArticles = [...filteredArticles].sort((a, b) => {
    switch (sortBy) {
      case "recent":
        return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
      case "citations":
        return b.citations - a.citations;
      case "impact":
        return b.impact - a.impact;
      case "downloads":
        return b.downloads - a.downloads;
      default:
        return 0;
    }
  });

  const handleSaveArticle = (articleId: string, articleTitle: string) => {
    if (savedArticles.includes(articleId)) {
      setSavedArticles(savedArticles.filter(id => id !== articleId));
      toast.success("Article removed from saved list");
    } else {
      setSavedArticles([...savedArticles, articleId]);
      toast.success("Article saved to your library");
    }
  };

  const handleShare = (article: any) => {
    navigator.clipboard.writeText(`Check out this research: "${article.title}" by ${article.authors.join(", ")} - DOI: ${article.doi}`);
    toast.success("Article link copied to clipboard");
  };

  const handleDownload = (article: any) => {
    if (article.openAccess) {
      toast.success(`Downloading "${article.title}"`);
    } else {
      toast.info("This article requires journal access");
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters and Sort */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Explore Research Articles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select value={filterJournal} onValueChange={setFilterJournal}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by Journal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Journals</SelectItem>
                <SelectItem value="Nature">Nature Neuroscience</SelectItem>
                <SelectItem value="Science">Science</SelectItem>
                <SelectItem value="Cell">Cell</SelectItem>
                <SelectItem value="Physical">Physical Review Letters</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={filterField} onValueChange={setFilterField}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by Field" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Fields</SelectItem>
                <SelectItem value="Neuroscience">Neuroscience</SelectItem>
                <SelectItem value="Computer Science">Computer Science</SelectItem>
                <SelectItem value="Biology">Biology</SelectItem>
                <SelectItem value="Physics">Physics</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="citations">Most Cited</SelectItem>
                <SelectItem value="impact">Highest Impact</SelectItem>
                <SelectItem value="downloads">Most Downloaded</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {sortedArticles.length} articles found
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Articles List */}
      <div className="space-y-4">
        {sortedArticles.map((article) => (
          <Card key={article.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {article.trending && (
                        <Badge variant="destructive" className="text-xs">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                      {article.openAccess && (
                        <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                          Open Access
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-xs">
                        Impact: {article.impact}
                      </Badge>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-2 cursor-pointer hover:text-primary">
                      {article.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <span>By {article.authors.join(", ")}</span>
                      <span>•</span>
                      <span>{article.journal}</span>
                      <span>•</span>
                      <span>{new Date(article.publishDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSaveArticle(article.id, article.title)}
                    className={savedArticles.includes(article.id) ? "text-primary" : ""}
                  >
                    <Star className={`h-4 w-4 ${savedArticles.includes(article.id) ? "fill-current" : ""}`} />
                  </Button>
                </div>

                {/* Abstract */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {article.abstract}
                </p>

                {/* Keywords */}
                <div className="flex flex-wrap gap-2">
                  {article.keywords.map((keyword) => (
                    <Badge key={keyword} variant="secondary" className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground">
                      #{keyword}
                    </Badge>
                  ))}
                </div>

                <Separator />

                {/* Stats and Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Award className="h-4 w-4" />
                      {article.citations} citations
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="h-4 w-4" />
                      {article.downloads} downloads
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      DOI: {article.doi}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleShare(article)}
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownload(article)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      {article.openAccess ? "Download" : "View"}
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="sm"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Discuss
                    </Button>
                    
                    <Button size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Read Full Text
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <Button variant="outline">
          Load More Articles
        </Button>
      </div>
    </div>
  );
}