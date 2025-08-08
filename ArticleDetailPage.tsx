import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  BookOpen,
  Download,
  Share2,
  Bookmark,
  Quote,
  Eye,
  Calendar,
  Users,
  Building,
  FileText,
  BarChart3,
  MessageSquare,
  Star,
  ExternalLink,
  Clock,
  TrendingUp
} from "lucide-react";

export function ArticleDetailPage() {
  const { articleId } = useParams();
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [hasRated, setHasRated] = useState(false);
  const [userRating, setUserRating] = useState(0);

  // Mock article data
  const article = {
    id: articleId,
    title: "Neural Plasticity in Aging: New Therapeutic Pathways for Cognitive Enhancement",
    abstract: "This comprehensive longitudinal study examines neural plasticity mechanisms in aging populations through advanced neuroimaging techniques and behavioral assessments. Our research reveals novel compensatory pathways that emerge in response to age-related neural changes, offering unprecedented insights into therapeutic interventions for cognitive decline. The study followed 500 participants aged 65-85 over a 5-year period, utilizing cutting-edge fMRI technology and comprehensive cognitive batteries.",
    authors: [
      {
        name: "Dr. Sarah Chen",
        avatar: "/placeholder.svg",
        affiliation: "Stanford University",
        email: "s.chen@stanford.edu"
      },
      {
        name: "Prof. Michael Rodriguez",
        avatar: "/placeholder.svg",
        affiliation: "MIT",
        email: "m.rodriguez@mit.edu"
      },
      {
        name: "Dr. Emily Watson",
        avatar: "/placeholder.svg",
        affiliation: "Harvard Medical School",
        email: "e.watson@hms.harvard.edu"
      }
    ],
    journal: {
      name: "Nature Neuroscience",
      impact_factor: 25.8,
      publisher: "Nature Publishing Group"
    },
    publication: {
      date: "March 15, 2024",
      volume: "27",
      issue: "3",
      pages: "412-428",
      doi: "10.1038/nn.2024.001"
    },
    metrics: {
      views: 15420,
      downloads: 3280,
      citations: 47,
      altmetric_score: 145,
      peer_reviews: 12
    },
    tags: ["neuroscience", "aging", "plasticity", "therapy", "cognition", "neuroimaging"],
    content: {
      introduction: "Aging is associated with widespread changes in brain structure and function, leading to cognitive decline in many individuals. However, recent advances in neuroimaging have revealed that the aging brain demonstrates remarkable plasticity and compensatory mechanisms...",
      methodology: "This longitudinal study employed a comprehensive approach combining structural and functional MRI, cognitive assessments, and behavioral measures. Participants underwent annual scanning sessions and cognitive evaluations...",
      results: "Our findings reveal three primary compensatory mechanisms: bilateral recruitment of frontal regions, enhanced connectivity between hippocampus and prefrontal cortex, and the emergence of novel functional networks...",
      discussion: "These results have significant implications for understanding healthy brain aging and developing targeted interventions. The identification of compensatory pathways opens new avenues for therapeutic development...",
      conclusion: "This study provides compelling evidence for the plasticity of the aging brain and identifies specific targets for cognitive enhancement interventions. Future research should focus on validating these findings in clinical populations..."
    },
    references: 42,
    supplementary: [
      "Supplementary Data 1: Complete participant demographics",
      "Supplementary Figure 1: Detailed brain activation maps",
      "Supplementary Table 1: Statistical analysis results",
      "Supplementary Methods: Extended methodology"
    ]
  };

  const relatedArticles = [
    {
      title: "Cognitive Reserve and Brain Plasticity in Healthy Aging",
      authors: "Johnson, M. et al.",
      journal: "Brain Research",
      year: "2024",
      citations: 23
    },
    {
      title: "Therapeutic Interventions for Age-Related Cognitive Decline",
      authors: "Williams, K. et al.",
      journal: "Journal of Neuroscience",
      year: "2023",
      citations: 31
    },
    {
      title: "Neuroplasticity Mechanisms Across the Lifespan",
      authors: "Brown, A. et al.",
      journal: "Nature Reviews Neuroscience",
      year: "2024",
      citations: 89
    }
  ];

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const handleRating = (rating: number) => {
    setUserRating(rating);
    setHasRated(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-xl font-semibold truncate max-w-96">{article.title}</h1>
              <p className="text-sm text-muted-foreground">{article.journal.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleBookmark}>
              <Bookmark className={`h-4 w-4 mr-2 ${isBookmarked ? "fill-current" : ""}`} />
              {isBookmarked ? "Saved" : "Save"}
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Article Header */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl leading-tight">{article.title}</CardTitle>
                <div className="space-y-4">
                  {/* Authors */}
                  <div>
                    <h4 className="font-medium mb-2">Authors</h4>
                    <div className="flex flex-wrap gap-3">
                      {article.authors.map((author, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={author.avatar} />
                            <AvatarFallback>{author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{author.name}</p>
                            <p className="text-xs text-muted-foreground">{author.affiliation}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Publication Info */}
                  <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {article.publication.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Building className="h-4 w-4" />
                      {article.journal.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <FileText className="h-4 w-4" />
                      Vol. {article.publication.volume}, Issue {article.publication.issue}
                    </span>
                    <span className="flex items-center gap-1">
                      <ExternalLink className="h-4 w-4" />
                      DOI: {article.publication.doi}
                    </span>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <Eye className="h-5 w-5 mx-auto mb-1 text-primary" />
                      <p className="text-lg font-semibold">{article.metrics.views.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Views</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <Download className="h-5 w-5 mx-auto mb-1 text-primary" />
                      <p className="text-lg font-semibold">{article.metrics.downloads.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Downloads</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <Quote className="h-5 w-5 mx-auto mb-1 text-primary" />
                      <p className="text-lg font-semibold">{article.metrics.citations}</p>
                      <p className="text-xs text-muted-foreground">Citations</p>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <TrendingUp className="h-5 w-5 mx-auto mb-1 text-primary" />
                      <p className="text-lg font-semibold">{article.metrics.altmetric_score}</p>
                      <p className="text-xs text-muted-foreground">Altmetric</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Article Content */}
            <Tabs defaultValue="abstract" className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="abstract">Abstract</TabsTrigger>
                <TabsTrigger value="introduction">Introduction</TabsTrigger>
                <TabsTrigger value="methods">Methods</TabsTrigger>
                <TabsTrigger value="results">Results</TabsTrigger>
                <TabsTrigger value="discussion">Discussion</TabsTrigger>
                <TabsTrigger value="references">References</TabsTrigger>
              </TabsList>

              <TabsContent value="abstract" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Abstract</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-justify leading-relaxed">{article.abstract}</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="introduction" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Introduction</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-justify leading-relaxed">{article.content.introduction}</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="methods" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Methodology</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-justify leading-relaxed">{article.content.methodology}</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="results" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Results</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-justify leading-relaxed">{article.content.results}</p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="discussion" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Discussion & Conclusion</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Discussion</h4>
                      <p className="text-justify leading-relaxed">{article.content.discussion}</p>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-semibold mb-2">Conclusion</h4>
                      <p className="text-justify leading-relaxed">{article.content.conclusion}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="references" className="mt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>References ({article.references})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">Complete reference list available in the full PDF download.</p>
                    <div className="mt-4">
                      <h4 className="font-semibold mb-3">Supplementary Materials</h4>
                      <ul className="space-y-2">
                        {article.supplementary.map((item, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <FileText className="h-4 w-4 text-primary" />
                            <span>{item}</span>
                            <Button variant="ghost" size="sm" className="ml-auto">
                              <Download className="h-4 w-4" />
                            </Button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <Quote className="h-4 w-4 mr-2" />
                  Cite Article
                </Button>
                <Button variant="outline" className="w-full">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Start Discussion
                </Button>
                <Button variant="outline" className="w-full">
                  <Users className="h-4 w-4 mr-2" />
                  Contact Authors
                </Button>
              </CardContent>
            </Card>

            {/* Journal Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Journal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="font-medium">{article.journal.name}</p>
                  <p className="text-sm text-muted-foreground">Impact Factor: {article.journal.impact_factor}</p>
                  <p className="text-sm text-muted-foreground">{article.journal.publisher}</p>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Journal
                </Button>
              </CardContent>
            </Card>

            {/* User Rating */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Rate This Article</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Button
                      key={star}
                      variant="ghost"
                      size="sm"
                      className="p-1"
                      onClick={() => handleRating(star)}
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= userRating ? "fill-current text-yellow-500" : "text-muted-foreground"
                        }`}
                      />
                    </Button>
                  ))}
                </div>
                {hasRated && (
                  <p className="text-sm text-muted-foreground">Thank you for rating!</p>
                )}
              </CardContent>
            </Card>

            {/* Related Articles */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Related Articles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {relatedArticles.map((related, index) => (
                  <div key={index} className="space-y-1 p-3 bg-muted/50 rounded-lg cursor-pointer hover:bg-muted/70">
                    <p className="font-medium text-sm line-clamp-2">{related.title}</p>
                    <p className="text-xs text-muted-foreground">{related.authors}</p>
                    <p className="text-xs text-muted-foreground">{related.journal} ({related.year}) • {related.citations} citations</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Reading Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Reading Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 inline mr-1" />
                    Estimated 5 min remaining
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}