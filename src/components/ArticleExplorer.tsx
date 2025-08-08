'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Download, ExternalLink } from "lucide-react";

interface ArticleExplorerProps {
  searchTerm?: string;
}

export function ArticleExplorer({ searchTerm }: ArticleExplorerProps) {
  const articles = [
    {
      id: "1",
      title: "Neural Plasticity in Aging: New Therapeutic Pathways",
      authors: ["Dr. Sarah Chen", "Prof. Michael Rodriguez"],
      journal: "Nature Neuroscience",
      year: 2024,
      citations: 89,
      downloads: 2847,
      doi: "10.1038/nn.2024.001",
      openAccess: true
    },
    {
      id: "2",
      title: "Machine Learning Applications in Drug Discovery",
      authors: ["Prof. Michael Rodriguez", "Dr. Emily Johnson"],
      journal: "Science",
      year: 2023,
      citations: 156,
      downloads: 3456,
      doi: "10.1126/science.2023.001",
      openAccess: false
    },
    {
      id: "3",
      title: "CRISPR-Cas9 Efficiency in Primary Human Cells",
      authors: ["Dr. Emily Johnson"],
      journal: "Cell",
      year: 2023,
      citations: 234,
      downloads: 4567,
      doi: "10.1016/j.cell.2023.001",
      openAccess: true
    }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Article Explorer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Discover the latest research publications and academic papers.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {articles.map((article) => (
          <Card key={article.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {article.authors.join(", ")}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <span>{article.journal}</span>
                    <span>•</span>
                    <span>{article.year}</span>
                    {article.openAccess && (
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
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Download className="h-4 w-4" />
                    {article.downloads.toLocaleString()} downloads
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    {article.citations} citations
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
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
      </div>
    </div>
  );
}
