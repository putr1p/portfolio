import { FileTextIcon, SearchXIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: "articles" | "not-found";
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title,
  description,
  icon = "articles",
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  const Icon = icon === "not-found" ? SearchXIcon : FileTextIcon;

  return (
    <Empty className="border py-12">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {actionLabel && actionHref && (
        <EmptyContent>
          <Button variant="outline" size="sm" asChild>
            <a href={actionHref}>{actionLabel}</a>
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}
