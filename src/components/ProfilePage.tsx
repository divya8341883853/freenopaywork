'use client'

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Building,
  Mail,
  ExternalLink,
  Users,
  BookOpen,
  Award,
  MessageCircle,
  UserPlus,
  Calendar,
  TrendingUp,
  Download,
  Share2,
  Eye,
  Star,
  Check,
  Globe
} from "lucide-react";

interface ProfilePageProps {
  userId: string;
}

export function ProfilePage({ userId }: ProfilePageProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  // Mock profile data
  const profile = {
    id: userId,
    name: "Dr. Sarah Chen",
    title: "Professor of Neuroscience",
    university: "Stanford University",
    department: "Department of Neuroscience",
    location: "Stanford, CA",
    email: "sarah.chen@stanford.edu",
    website: "https://sarahchen.stanford.edu",
    avatar: "/placeholder.svg",
    verified: true,
    bio: "Leading researcher in neural plasticity and cognitive enhancement. My work focuses on understanding brain adaptation mechanisms in aging populations and developing therapeutic interventions for neurodegenerative diseases.",
    interests: ["Neural Plasticity", "Cognitive Enhancement", "Brain Imaging", "Neurodegenerative Diseases", "Therapeutic Interventions"],
    stats: {
      publications: 156,
      citations: 8947,
      hIndex: 42,
      followers: 2847,
      following: 892,
      collaborations: 34
    },
    recentWork: [
      {
        id: "1",
        title: "Neural Plasticity in Aging: New Therapeutic Pathways",
        journal: "Nature Neuroscience",
        year: 2024,
        citations: 89,
        downloads: 2847,
        openAccess: true
      },
      {
        id: "2",
        title: "Cognitive Enhancement through Targeted Brain Stimulation",
        journal: "Science",
        year: 2023,
        citations: 156,
        downloads: 3456,
        openAccess: false
      },
      {
        id: "3",
        title: "Mechanisms of Synaptic Adaptation in Learning",
        journal: "Cell",
        year: 2023,
        citations: 234,
        downloads: 4567,
        openAccess: true
      }
    ],
    collaborators: [
      { name: "Prof. Michael Rodriguez", university: "MIT", avatar: "/placeholder.svg" },
      { name: "Dr. Emily Johnson", university: "Harvard", avatar: "/placeholder.svg" },
      { name: "Dr. Lisa Wang", university: "Johns Hopkins", avatar: "/placeholder.svg" },
      { name: "Prof. David Kim", university: "UC Berkeley", avatar: "/placeholder.svg" }
    ],
    achievements: [
      "Nobel Prize Nomination (2024)",
      "Distinguished Career Award - Society for Neuroscience (2023)",
      "Editor-in-Chief, Journal of Neural Plasticity (2022-present)",
      "NIH BRAIN Initiative Investigator (2021-2026)"
    ]
  };

  const handleConnect = () => {
    setIsConnected(!isConnected);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-primary/5 border-b">
        <div className="max-w-6xl mx-auto p-6">
          <div className="flex items-start gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32">
                <AvatarImage src={profile.avatar} />
                <AvatarFallback className="text-2xl">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              {profile.verified && (
                <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-2">
                  <Check className="h-4 w-4 text-white" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2">{profile.name}</h1>
                  <p className="text-xl text-muted-foreground mb-2">{profile.title}</p>
                  <div className="flex items-center gap-4 text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Building className="h-4 w-4" />
                      {profile.university}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {profile.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant={isConnected ? "outline" : "default"}
                    onClick={handleConnect}
                  >
                    {isConnected ? (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Connected
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4 mr-2" />
                        Connect
                      </>
                    )}
                  </Button>
                  
                  <Button
                    variant={isFollowing ? "outline" : "secondary"}
                    onClick={handleFollow}
                  >
                    {isFollowing ? "Following" : "Follow"}
                  </Button>
                  
                  <Button variant="outline">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Message
                  </Button>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">{profile.bio}</p>

              <div className="flex items-center gap-4 text-sm">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-1 text-primary hover:underline">
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
                <a href={profile.website} className="flex items-center gap-1 text-primary hover:underline">
                  <Globe className="h-4 w-4" />
                  Website
                </a>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mt-6 pt-6 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold">{profile.stats.publications}</div>
              <div className="text-sm text-muted-foreground">Publications</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{profile.stats.citations.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Citations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{profile.stats.hIndex}</div>
              <div className="text-sm text-muted-foreground">h-index</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{profile.stats.followers.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Followers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{profile.stats.following}</div>
              <div className="text-sm text-muted-foreground">Following</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{profile.stats.collaborations}</div>
              <div className="text-sm text-muted-foreground">Collaborations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">
        <Tabs defaultValue="publications" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="publications">Publications</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="collaborators">Collaborators</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="publications" className="space-y-4">
            {profile.recentWork.map((work) => (
              <Card key={work.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{work.title}</h3>
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <span>{work.journal}</span>
                        <span>•</span>
                        <span>{work.year}</span>
                        {work.openAccess && (
                          <>
                            <span>•</span>
                            <Badge variant="secondary" className="bg-green-100 text-green-700">
                              Open Access
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Award className="h-4 w-4" />
                        {work.citations} citations
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        {work.downloads.toLocaleString()} downloads
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                      <Button size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Read
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="about" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Biography</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{profile.bio}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Research Interests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <Badge key={interest} variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-muted-foreground" />
                  <span>{profile.department}, {profile.university}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${profile.email}`} className="text-primary hover:underline">
                    {profile.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a href={profile.website} className="text-primary hover:underline">
                    Personal Website
                  </a>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="collaborators" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {profile.collaborators.map((collaborator, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={collaborator.avatar} />
                        <AvatarFallback>
                          {collaborator.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold">{collaborator.name}</h3>
                        <p className="text-sm text-muted-foreground">{collaborator.university}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Awards and Recognition</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {profile.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                      <Award className="h-5 w-5 text-primary" />
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
