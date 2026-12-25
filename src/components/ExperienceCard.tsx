import { ArrowUpRightIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ExperienceCardProps {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  summary: string;
  tags: string[];
}

export function ExperienceCard({
  id,
  title,
  company,
  startDate,
  endDate,
  summary,
  tags,
}: ExperienceCardProps) {
  const isCurrent = endDate.toLowerCase() === "current";

  return (
    <Card className="h-full justify-between transition-colors hover:ring-foreground/25">
      <div className="flex flex-col gap-(--card-spacing)">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{company}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-xs">
              {startDate} — {endDate}
            </span>
          </CardDescription>
          {isCurrent && (
            <CardAction>
              <Badge variant="secondary">Current</Badge>
            </CardAction>
          )}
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
          <a href={`/experiences/${id}/`}>
            Read details
            <ArrowUpRightIcon data-icon="inline-end" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
