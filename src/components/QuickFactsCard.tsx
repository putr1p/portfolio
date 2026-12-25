import { ArrowUpRightIcon } from "lucide-react";

import { SocialIcon } from "@/components/SocialIcon";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getActiveSocials } from "@/data/site";

const QUICK_FACTS = [
  { label: "Role", value: "Solutions Architect, AWS" },
  { label: "Location", value: "Austin, TX" },
  { label: "Focus", value: "Cloud Architecture, Security & Data Protection" },
  { label: "Exploring", value: "AI on embedded hardware" },
] as const;

export function QuickFactsCard() {
  const socials = getActiveSocials();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
          At a glance
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        {QUICK_FACTS.map((item, idx) => (
          <div key={item.label} className="flex flex-col gap-3">
            {idx > 0 && <Separator />}
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <span className="font-mono text-xs text-muted-foreground">
                {item.label}
              </span>
              <span className="text-sm font-medium text-foreground sm:text-right">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </CardContent>

      {socials.length > 0 && (
        <CardFooter className="flex flex-wrap gap-2">
          {socials.map((social) => (
            <Button key={social.name} variant="ghost" size="sm" asChild>
              <a href={social.url} target="_blank" rel="noopener noreferrer">
                <SocialIcon name={social.name} data-icon="inline-start" />
                {social.name}
                <ArrowUpRightIcon data-icon="inline-end" />
              </a>
            </Button>
          ))}
        </CardFooter>
      )}
    </Card>
  );
}
