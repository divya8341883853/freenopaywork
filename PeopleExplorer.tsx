import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Filter,
  UserPlus,
  MessageCircle,
  MapPin,
  Building,
  GraduationCap,
  Star,
  Users,
  Check
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface PeopleExplorerProps {
  searchTerm: string;
}

export function PeopleExplorer({ searchTerm }: PeopleExplorerProps) {
  const [filterInstitution, setFilterInstitution] = useState("");
  const [filterField, setFilterField] = useState("");
  const [sentRequests, setSentRequests] = useState<string[]>([]);
  const [friends, setFriends] = useState<string[]>(["2", "5"]);

  const mockPeople = [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      title: "Professor of Neuroscience",
      university: "Stanford University",
      location: "Stanford, CA",
      avatar: "/placeholder.svg",
      field: "Neuroscience",
      citations: 2847,
      hIndex: 32,
      publications: 156,
      expertise: ["Neural Networks", "Brain Imaging", "Cognitive Science"],
      recentWork: "Neural Plasticity in Aging Populations",
      isVerified: true
    },
    {
      id: "2",
      name: "Prof. Michael Rodriguez",
      title: "Senior Researcher",
      university: "MIT",
      location: "Cambridge, MA",
      avatar: "/placeholder.svg",
      field: "Computer Science",
      citations: 1923,
      hIndex: 28,
      publications: 89,
      expertise: ["Machine Learning", "AI", "Drug Discovery"],
      recentWork: "ML Applications in Pharmaceutical Research",
      isVerified: true
    },
    {
      id: "3",
      name: "Dr. Emily Johnson",
      title: "Research Scientist",
      university: "Harvard Medical School",
      location: "Boston, MA",
      avatar: "/placeholder.svg",
      field: "Medicine",
      citations: 1456,
      hIndex: 24,
      publications: 67,
      expertise: ["Oncology", "Immunotherapy", "Clinical Trials"],
      recentWork: "Novel Cancer Treatment Approaches",
      isVerified: false
    },
    {
      id: "4",
      name: "Prof. David Kim",
      title: "Associate Professor",
      university: "UC Berkeley",
      location: "Berkeley, CA",
      avatar: "/placeholder.svg",
      field: "Physics",
      citations: 3124,
      hIndex: 38,
      publications: 142,
      expertise: ["Quantum Computing", "Quantum Mechanics", "Theoretical Physics"],
      recentWork: "Quantum Entanglement Applications",
      isVerified: true
    },
    {
      id: "5",
      name: "Dr. Lisa Wang",
      title: "Principal Investigator",
      university: "Johns Hopkins",
      location: "Baltimore, MD",
      avatar: "/placeholder.svg",
      field: "Biology",
      citations: 2156,
      hIndex: 31,
      publications: 98,
      expertise: ["Genetics", "CRISPR", "Gene Therapy"],
      recentWork: "Gene Editing in Rare Diseases",
      isVerified: true
    }
  ];

  const handleSendRequest = (personId: string, personName: string) => {
    if (friends.includes(personId)) {
      toast.info(`You are already connected with ${personName}`);
      return;
    }
    
    setSentRequests([...sentRequests, personId]);
    toast.success(`Friend request sent to ${personName}`);
  };

  const handleMessage = (personName: string) => {
    toast.success(`Opening chat with ${personName}`);
  };

  const filteredPeople = mockPeople.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.field.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.university.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesInstitution = !filterInstitution || person.university.includes(filterInstitution);
    const matchesField = !filterField || person.field === filterField;
    
    return matchesSearch && matchesInstitution && matchesField;
  });

  const getConnectionStatus = (personId: string) => {
    if (friends.includes(personId)) return "connected";
    if (sentRequests.includes(personId)) return "pending";
    return "none";
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Explore Researchers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <Select value={filterInstitution} onValueChange={setFilterInstitution}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Institution" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Institutions</SelectItem>
                  <SelectItem value="Stanford">Stanford University</SelectItem>
                  <SelectItem value="MIT">MIT</SelectItem>
                  <SelectItem value="Harvard">Harvard Medical School</SelectItem>
                  <SelectItem value="UC Berkeley">UC Berkeley</SelectItem>
                  <SelectItem value="Johns Hopkins">Johns Hopkins</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex-1">
              <Select value={filterField} onValueChange={setFilterField}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by Field" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Fields</SelectItem>
                  <SelectItem value="Neuroscience">Neuroscience</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Medicine">Medicine</SelectItem>
                  <SelectItem value="Physics">Physics</SelectItem>
                  <SelectItem value="Biology">Biology</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="grid" className="w-full">
        <TabsList>
          <TabsTrigger value="grid">Grid View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>
        
        <TabsContent value="grid" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPeople.map((person) => {
              const connectionStatus = getConnectionStatus(person.id);
              
              return (
                <Card key={person.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                      <div className="relative">
                        <Avatar className="h-20 w-20">
                          <AvatarImage src={person.avatar} />
                          <AvatarFallback>{person.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        {person.isVerified && (
                          <div className="absolute -top-1 -right-1 bg-blue-500 rounded-full p-1">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg">{person.name}</h3>
                    <p className="text-sm text-muted-foreground">{person.title}</p>
                    <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                      <Building className="h-4 w-4" />
                      {person.university}
                    </div>
                    <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {person.location}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div>
                        <div className="font-semibold text-sm">{person.citations}</div>
                        <div className="text-xs text-muted-foreground">Citations</div>
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{person.hIndex}</div>
                        <div className="text-xs text-muted-foreground">h-index</div>
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{person.publications}</div>
                        <div className="text-xs text-muted-foreground">Papers</div>
                      </div>
                    </div>

                    {/* Expertise */}
                    <div>
                      <h4 className="text-sm font-medium mb-2">Expertise</h4>
                      <div className="flex flex-wrap gap-1">
                        {person.expertise.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Recent Work */}
                    <div>
                      <h4 className="text-sm font-medium mb-1">Recent Work</h4>
                      <p className="text-xs text-muted-foreground">{person.recentWork}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      {connectionStatus === "connected" ? (
                        <Button size="sm" className="flex-1">
                          <Check className="h-4 w-4 mr-2" />
                          Connected
                        </Button>
                      ) : connectionStatus === "pending" ? (
                        <Button variant="outline" size="sm" className="flex-1" disabled>
                          <Users className="h-4 w-4 mr-2" />
                          Request Sent
                        </Button>
                      ) : (
                        <Button 
                          size="sm" 
                          className="flex-1"
                          onClick={() => handleSendRequest(person.id, person.name)}
                        >
                          <UserPlus className="h-4 w-4 mr-2" />
                          Connect
                        </Button>
                      )}
                      
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleMessage(person.name)}
                      >
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="list" className="mt-6">
          <div className="space-y-4">
            {filteredPeople.map((person) => {
              const connectionStatus = getConnectionStatus(person.id);
              
              return (
                <Card key={person.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={person.avatar} />
                          <AvatarFallback>{person.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        {person.isVerified && (
                          <div className="absolute -top-1 -right-1 bg-blue-500 rounded-full p-1">
                            <Check className="h-3 w-3 text-white" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{person.name}</h3>
                        <p className="text-muted-foreground">{person.title}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <div className="flex items-center gap-1">
                            <Building className="h-4 w-4" />
                            {person.university}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {person.location}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mt-2">
                          {person.expertise.slice(0, 4).map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                          <div>
                            <div className="font-semibold">{person.citations}</div>
                            <div className="text-muted-foreground">Citations</div>
                          </div>
                          <div>
                            <div className="font-semibold">{person.hIndex}</div>
                            <div className="text-muted-foreground">h-index</div>
                          </div>
                          <div>
                            <div className="font-semibold">{person.publications}</div>
                            <div className="text-muted-foreground">Papers</div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {connectionStatus === "connected" ? (
                            <Button size="sm">
                              <Check className="h-4 w-4 mr-2" />
                              Connected
                            </Button>
                          ) : connectionStatus === "pending" ? (
                            <Button variant="outline" size="sm" disabled>
                              <Users className="h-4 w-4 mr-2" />
                              Pending
                            </Button>
                          ) : (
                            <Button 
                              size="sm"
                              onClick={() => handleSendRequest(person.id, person.name)}
                            >
                              <UserPlus className="h-4 w-4 mr-2" />
                              Connect
                            </Button>
                          )}
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleMessage(person.name)}
                          >
                            <MessageCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}