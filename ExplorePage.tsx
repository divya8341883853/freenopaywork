import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  TrendingUp,
  BookOpen,
  Users,
  Building,
  MessageCircle,
  Award,
  Eye,
  ExternalLink,
  Calendar,
  MapPin,
  Star,
  ChevronRight,
  Search,
  Filter,
  SortDesc,
  Clock,
  Flame
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function ExplorePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("trending");

  const trendingArticles = [
    {
      id: "1",
      title: "Breakthrough in Quantum Computing: 1000-Qubit Processor Achieved",
      journal: "Nature",
      authors: ["Dr. Sarah Chen", "Prof. Michael Rodriguez"],
      reads: 15420,
      citations: 89,
      publishDate: "2024-01-15",
      trending: true
    },
    {
      id: "2", 
      title: "AI-Driven Drug Discovery Reduces Development Time by 70%",
      journal: "Science",
      authors: ["Dr. Lisa Wang", "Prof. David Kim"],
      reads: 12890,
      citations: 156,
      publishDate: "2024-01-12",
      trending: true
    },
    {
      id: "3",
      title: "CRISPR 3.0: Enhanced Precision in Gene Editing",
      journal: "Cell",
      authors: ["Dr. Emily Johnson", "Dr. Lisa Wang"],
      reads: 10567,
      citations: 234,
      publishDate: "2024-01-10",
      trending: true
    }
  ];

  const trendingQuestions = [
    {
      id: "1",
      question: "What are the ethical implications of AI consciousness in research?",
      author: "Dr. Sarah Chen",
      tags: ["AI", "ethics", "consciousness"],
      answers: 42,
      views: 2847,
      timestamp: "6 hours ago"
    },
    {
      id: "2",
      question: "How can quantum computing accelerate climate modeling?",
      author: "Prof. Michael Rodriguez", 
      tags: ["quantum-computing", "climate", "modeling"],
      answers: 28,
      views: 1923,
      timestamp: "12 hours ago"
    },
    {
      id: "3",
      question: "Best practices for reproducible machine learning experiments?",
      author: "Dr. David Kim",
      tags: ["machine-learning", "reproducibility", "experiments"],
      answers: 67,
      views: 3456,
      timestamp: "1 day ago"
    }
  ];

  const trendingPeople = [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      title: "Professor of Neuroscience",
      university: "Stanford University",
      avatar: "/placeholder.svg",
      followers: 15420,
      publications: 156,
      citations: 2847,
      recentAchievement: "Received Nobel Prize nomination"
    },
    {
      id: "2",
      name: "Prof. Michael Rodriguez",
      title: "Senior AI Researcher",
      university: "MIT",
      avatar: "/placeholder.svg",
      followers: 12890,
      publications: 89,
      citations: 1923,
      recentAchievement: "Published breakthrough AI paper"
    },
    {
      id: "3",
      name: "Dr. Lisa Wang",
      title: "Principal Investigator",
      university: "Johns Hopkins",
      avatar: "/placeholder.svg",
      followers: 10567,
      publications: 98,
      citations: 2156,
      recentAchievement: "Led successful gene therapy trial"
    }
  ];

  const trendingUniversities = [
    {
      id: "1",
      name: "Stanford University",
      location: "Stanford, CA",
      logo: "/placeholder.svg",
      ranking: 1,
      researchers: 15420,
      publications: 8947,
      specialties: ["AI", "Neuroscience", "Engineering"],
      recentNews: "Launches $1B AI research initiative"
    },
    {
      id: "2",
      name: "MIT",
      location: "Cambridge, MA", 
      logo: "/placeholder.svg",
      ranking: 2,
      researchers: 12890,
      publications: 7634,
      specialties: ["Technology", "Engineering", "Computer Science"],
      recentNews: "Opens new quantum computing lab"
    },
    {
      id: "3",
      name: "Harvard University",
      location: "Cambridge, MA",
      logo: "/placeholder.svg",
      ranking: 3,
      researchers: 11234,
      publications: 6789,
      specialties: ["Medicine", "Biology", "Public Health"],
      recentNews: "Breakthrough in cancer immunotherapy"
    }
  ];

  if (selectedCategory) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            onClick={() => setSelectedCategory(null)}
            className="text-muted-foreground"
          >
            ← Back to Explore
          </Button>
          <h2 className="text-2xl font-semibold capitalize">{selectedCategory}</h2>
        </div>
        
        {/* Detailed view content would go here */}
        <Card>
          <CardContent className="p-6">
            <p className="text-muted-foreground">
              Detailed {selectedCategory} content will be displayed here.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Search and Filters */}
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Explore Research</h1>
          <p className="text-muted-foreground">
            Discover breakthroughs, connect with researchers, and stay updated with academic trends.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search articles, people, institutions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <SortDesc className="h-4 w-4 mr-2" />
              Sort
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content with Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:w-fit">
          <TabsTrigger value="trending" className="flex items-center gap-2">
            <Flame className="h-4 w-4" />
            <span className="hidden sm:inline">Trending</span>
          </TabsTrigger>
          <TabsTrigger value="articles" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">Articles</span>
          </TabsTrigger>
          <TabsTrigger value="people" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">People</span>
          </TabsTrigger>
          <TabsTrigger value="institutions" className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            <span className="hidden sm:inline">Institutions</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trending" className="mt-6">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Featured Articles Column */}
            <div className="xl:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Hot Articles
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {trendingArticles.map((article, index) => (
                    <div key={article.id} className="flex gap-4 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">{index + 1}</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{article.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2 flex-wrap">
                          <span>By {article.authors.join(", ")}</span>
                          <span>•</span>
                          <span className="text-primary font-medium">{article.journal}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{new Date(article.publishDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Eye className="h-3 w-3" />
                            {article.reads.toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Award className="h-3 w-3" />
                            {article.citations}
                          </div>
                          <Badge variant="destructive" className="text-xs">
                            <Flame className="h-3 w-3 mr-1" />
                            Hot
                          </Badge>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-primary" />
                    Trending Discussions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {trendingQuestions.map((question) => (
                    <div key={question.id} className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                      <h3 className="font-semibold mb-2 line-clamp-2">{question.question}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <span>by {question.author}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{question.timestamp}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {question.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{question.answers} answers</span>
                          <span>{question.views.toLocaleString()} views</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Content */}
            <div className="space-y-6">
              {/* Top Researchers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="h-5 w-5 text-primary" />
                    Rising Stars
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {trendingPeople.slice(0, 3).map((person, index) => (
                    <div key={person.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-primary">{index + 1}</span>
                      </div>
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={person.avatar} />
                        <AvatarFallback className="text-xs">{person.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{person.name}</h4>
                        <p className="text-xs text-muted-foreground truncate">{person.university}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full mt-3" onClick={() => setActiveTab("people")}>
                    View All Researchers
                  </Button>
                </CardContent>
              </Card>

              {/* Top Institutions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Building className="h-5 w-5 text-primary" />
                    Top Institutions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {trendingUniversities.slice(0, 3).map((university) => (
                    <div key={university.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-primary">#{university.ranking}</span>
                      </div>
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={university.logo} />
                        <AvatarFallback className="text-xs">{university.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{university.name}</h4>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-2 w-2" />
                          <span className="truncate">{university.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full mt-3" onClick={() => setActiveTab("institutions")}>
                    View All Institutions
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="articles" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {trendingArticles.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-3 line-clamp-2">{article.title}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div>By {article.authors.join(", ")}</div>
                    <div className="text-primary font-medium">{article.journal}</div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(article.publishDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {article.reads.toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Award className="h-3 w-3" />
                        {article.citations}
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Trending
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="people" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {trendingPeople.map((person) => (
              <Card key={person.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={person.avatar} />
                      <AvatarFallback>{person.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold">{person.name}</h3>
                      <p className="text-sm text-muted-foreground">{person.title}</p>
                      <p className="text-sm text-muted-foreground">{person.university}</p>
                    </div>
                  </div>
                  <p className="text-sm text-primary mb-4">{person.recentAchievement}</p>
                  <div className="grid grid-cols-3 gap-4 text-center text-xs">
                    <div>
                      <div className="font-semibold">{person.followers.toLocaleString()}</div>
                      <div className="text-muted-foreground">Followers</div>
                    </div>
                    <div>
                      <div className="font-semibold">{person.publications}</div>
                      <div className="text-muted-foreground">Papers</div>
                    </div>
                    <div>
                      <div className="font-semibold">{person.citations.toLocaleString()}</div>
                      <div className="text-muted-foreground">Citations</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="institutions" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {trendingUniversities.map((university) => (
              <Card key={university.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={university.logo} />
                      <AvatarFallback>{university.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold">{university.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {university.location}
                      </div>
                      <div className="text-sm text-primary">#{university.ranking} Global Ranking</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {university.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{university.recentNews}</p>
                  <div className="grid grid-cols-2 gap-4 text-center text-xs">
                    <div>
                      <div className="font-semibold">{university.researchers.toLocaleString()}</div>
                      <div className="text-muted-foreground">Researchers</div>
                    </div>
                    <div>
                      <div className="font-semibold">{university.publications.toLocaleString()}</div>
                      <div className="text-muted-foreground">Publications</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}