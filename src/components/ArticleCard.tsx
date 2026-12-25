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

interface ArticleCardProps {
  id: string;
  title: string;
  dateLabel: string;
  publication?: string;
  externalUrl?: string;
  summary?: string;
  tags: string[];
}

export function ArticleCard({
  id,
  title,
  dateLabel,
  publication,
  externalUrl,
  summary,
  tags,
}: ArticleCardProps) {
  const href = externalUrl ?? `/blog/${id}/`;
  const ctaLabel = externalUrl
    ? publication
      ? `Read on ${publication}`
      : "Read article"
    : "Read article";

  return (
    <Card className="h-full justify-between transition-colors hover:ring-foreground/25">
      <div className="flex flex-col gap-(--card-spacing)">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription className="font-mono text-xs">
            {dateLabel}
          </CardDescription>
          {publication && (
            <CardAction>
              <Badge variant="secondary">{publication}</Badge>
            </CardAction>
          )}
        </CardHeader>

        {(summary || tags.length > 0) && (
          <CardContent className="flex flex-col gap-3">
            {summary && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {summary}
              </p>
            )}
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
        )}
      </div>

      <CardFooter>
        <Button variant="ghost" size="sm" asChild>
          {externalUrl ? (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {ctaLabel}
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          ) : (
            <a href={href}>
              {ctaLabel}
              <ArrowUpRightIcon data-icon="inline-end" />
            </a>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
