import { ArrowUpRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProjectCardProps {
  id: string;
  title: string;
  dateLabel: string;
  summary: string;
  tags: string[];
}

export function ProjectCard({
  id,
  title,
  dateLabel,
  summary,
  tags,
}: ProjectCardProps) {
  return (
    <Card className="h-full justify-between transition-colors hover:ring-foreground/25">
      <div className="flex flex-col gap-(--card-spacing)">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="font-mono text-xs">
            {dateLabel}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {summary}
          </p>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </div>

      <CardFooter>
        <Button variant="ghost" size="sm" asChild>
          <a href={`/projects/${id}/`}>
            View project
            <ArrowUpRightIcon data-icon="inline-end" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
