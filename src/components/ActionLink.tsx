import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ActionLinkProps {
  href: string;
  label: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg";
  arrow?: "start" | "end";
}

export function ActionLink({
  href,
  label,
  variant = "default",
  size = "default",
  arrow,
}: ActionLinkProps) {
  return (
    <Button variant={variant} size={size} asChild>
      <a href={href}>
        {arrow === "start" && <ArrowLeftIcon data-icon="inline-start" />}
        {label}
        {arrow === "end" && <ArrowRightIcon data-icon="inline-end" />}
      </a>
    </Button>
  );
}
