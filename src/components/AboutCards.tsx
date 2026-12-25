import { ArrowUpRightIcon } from "lucide-react";

import { SocialIcon } from "@/components/SocialIcon";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getActiveSocials } from "@/data/site";

const INTEREST_AREAS = [
  "How to influence and educate developers on security best practices.",
  "Data Protection and creating security practices around how to safeguard data.",
];

const HOBBIES = [
  "Working out",
  "Running",
  "Watching Cricket & F1",
  "Read analysis / analyze data from my favorite sports when I can.",
  "Music",
];

export function AboutCards() {
  const socials = getActiveSocials();

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Interest Areas</CardTitle>
            <CardDescription>Topics I spend the most time on.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
              {INTEREST_AREAS.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/40"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hobbies</CardTitle>
            <CardDescription>Outside of architecture and code.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
              {HOBBIES.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/40"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {socials.length > 0 && (
        <>
          <Separator />
          <section className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold tracking-tight">Socials</h2>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <Button key={social.name} variant="outline" asChild>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SocialIcon name={social.name} data-icon="inline-start" />
                    {social.name}
                    <ArrowUpRightIcon data-icon="inline-end" />
                  </a>
                </Button>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
