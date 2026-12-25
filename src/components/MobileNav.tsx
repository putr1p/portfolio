import * as React from "react";
import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_ITEMS, SITE } from "@/data/site";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  currentPath: string;
}

function isActivePath(currentPath: string, href: string): boolean {
  if (href === "/") return currentPath === "/";
  return currentPath === href || currentPath.startsWith(href);
}

export function MobileNav({ currentPath }: MobileNavProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open navigation menu">
            <MenuIcon />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-72 gap-0">
          <SheetHeader className="pb-4">
            <SheetTitle>{SITE.name}</SheetTitle>
            <SheetDescription className="sr-only">
              Site navigation links
            </SheetDescription>
          </SheetHeader>
          <Separator />
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1 p-4"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(currentPath, item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
