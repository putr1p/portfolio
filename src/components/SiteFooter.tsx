import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SocialIcon } from "@/components/SocialIcon";
import { getActiveSocials, SITE } from "@/data/site";

interface SiteFooterProps {
  year: number;
}

export function SiteFooter({ year }: SiteFooterProps) {
  const socials = getActiveSocials();

  return (
    <footer className="mt-auto">
      <Separator />
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center lg:px-10">
        <p className="text-sm text-muted-foreground">
          © {year} {SITE.name} · Built with{" "}
          <a
            href="https://astro.build"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Astro
          </a>{" "}
          &amp;{" "}
          <a
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            shadcn/ui
          </a>{" "}
          ·{" "}
          <a
            href={SITE.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Source
          </a>
        </p>

        {socials.length > 0 && (
          <div className="flex items-center gap-1">
            {socials.map((social) => (
              <Button key={social.name} variant="ghost" size="icon" asChild>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <SocialIcon name={social.name} />
                </a>
              </Button>
            ))}
          </div>
        )}
      </div>
    </footer>
  );
}
