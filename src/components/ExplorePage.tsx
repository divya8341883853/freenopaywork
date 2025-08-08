'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Users, BookOpen, Calendar } from "lucide-react";

export function ExplorePage() {
  const trendingTopics = [
    { name: "Neural Plasticity", change: "+15%", trend: "up" },
    { name: "CRISPR Gene Editing", change: "+12%", trend: "up" },
    { name: "Machine Learning in Drug Discovery", change: "+8%", trend: "up" },
    { name: "Quantum Computing", change: "-3%", trend: "down" }
  ];

  const upcomingEvents = [
    {
      title: "Neuroscience Symposium 2024",
      date: "March 15-17, 2024",
      location: "Stanford University",
      attendees: 450
    },
    {
      title: "AI in Healthcare Conference",
      date: "April 5-7, 2024",
      location: "MIT",
      attendees: 320
    }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Explore
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Discover trending topics, upcoming events, and emerging research areas.
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Trending Topics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Trending Topics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trendingTopics.map((topic, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{topic.name}</span>
                  <div className="flex items-center gap-2">
                    {topic.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <Badge variant={topic.trend === "up" ? "default" : "secondary"}>
                      {topic.change}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <h3 className="font-semibold mb-2">{event.title}</h3>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      {event.attendees} attendees
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="mt-3">
                    Register
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Research Areas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Research Areas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Neuroscience",
              "Machine Learning",
              "Biotechnology",
              "Quantum Computing",
              "Climate Science",
              "Robotics",
              "Genomics",
              "Materials Science"
            ].map((area) => (
              <Button key={area} variant="outline" className="h-20">
                {area}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
