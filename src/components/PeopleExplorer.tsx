'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Users, Search, Filter } from "lucide-react";

interface PeopleExplorerProps {
  searchTerm?: string;
}

export function PeopleExplorer({ searchTerm }: PeopleExplorerProps) {
  const people = [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      title: "Professor of Neuroscience",
      university: "Stanford University",
      avatar: "/placeholder.svg",
      interests: ["Neural Plasticity", "Cognitive Enhancement"],
      followers: 2847,
      publications: 156
    },
    {
      id: "2",
      name: "Prof. Michael Rodriguez",
      title: "Senior Researcher",
      university: "MIT",
      avatar: "/placeholder.svg",
      interests: ["Machine Learning", "Drug Discovery"],
      followers: 1892,
      publications: 89
    },
    {
      id: "3",
      name: "Dr. Emily Johnson",
      title: "Postdoctoral Fellow",
      university: "Harvard University",
      avatar: "/placeholder.svg",
      interests: ["CRISPR", "Gene Editing"],
      followers: 567,
      publications: 23
    }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            People Explorer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Discover and connect with researchers in your field.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {people.map((person) => (
          <Card key={person.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={person.avatar} />
                  <AvatarFallback>
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold">{person.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {person.title} • {person.university}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {person.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">
                    {person.followers.toLocaleString()} followers
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {person.publications} publications
                  </div>
                  <Button variant="outline" size="sm" className="mt-2">
                    Connect
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
