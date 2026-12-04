import { Link, useLocation } from "wouter";
import { Menu, X, Shirt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import logoWhite from "@assets/POP_PLACEHOLDER_LOGO_WHITE.svg";
import logoDark from "@assets/POP_PLACEHOLDER_LOGO.svg";
import { JOIN_PAGE_ENABLED } from "@/lib/siteFeatures";

export function Navigation() {
  const [location, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isJoinPage = location === "/join";
  const isHomePage = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const transparent = isJoinPage || ((isHomePage) && !scrolled && !mobileMenuOpen);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        transparent
          ? "bg-transparent"
          : "bg-background/95 backdrop-blur-sm border-b border-border"
      }`}
    >
      <nav className="w-full px-6 sm:px-12 lg:px-20">
        <div className="relative flex items-center justify-between py-5">
          <Link href="/" data-testid="link-home" className="relative z-10 shrink-0">
            <img
              src={transparent ? logoWhite : logoDark}
              alt="POP - Providers Organized for Power"
              className={`h-[60px] sm:h-[76px] w-auto ${transparent ? "" : "logo-foreground"}`}
              data-testid="img-logo"
            />
          </Link>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href="/campaign/"
              className={`font-display text-sm transition-colors ${transparent ? "text-white/70 hover:text-white" : "text-foreground/70 hover:text-foreground"}`}
              data-testid="link-nav-campaign"
            >
              CAMPAIGN
            </a>
            <Link
              href="/events"
              className={`font-display text-sm transition-colors ${transparent ? "text-white/70 hover:text-white" : "text-foreground/70 hover:text-foreground"}`}
              data-testid="link-nav-events"
            >
              EVENTS
            </Link>
            <Link
              href="/press"
              className={`font-display text-sm transition-colors ${transparent ? "text-white/70 hover:text-white" : "text-foreground/70 hover:text-foreground"}`}
              data-testid="link-nav-press"
            >
              PRESS
            </Link>
            {JOIN_PAGE_ENABLED && isJoinPage && (
              <button
                onClick={() => navigate("/")}
                className={`flex items-center justify-center w-9 h-9 transition-colors ${transparent ? "text-white/60 hover:text-white" : "text-foreground/60 hover:text-foreground"}`}
                data-testid="button-nav-close"
                aria-label="Back to home"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            <Button asChild className="font-display text-sm h-9 px-5">
              <a href="/campaign/#join" data-testid="button-nav-signup">
                JOIN
              </a>
            </Button>
            <a
              href="/support/"
              className={`inline-flex items-center gap-2 h-9 px-5 rounded-md font-display text-sm transition-colors ${transparent ? "bg-white text-[#2B1C1F] hover:bg-white/85" : "bg-[#2B1C1F] text-white hover:bg-black"}`}
              data-testid="button-nav-support"
            >
              <Shirt className="w-4 h-4" aria-hidden="true" />
              SUPPORT
            </a>
          </div>

          <button
            type="button"
            className={`sm:hidden relative z-10 flex items-center justify-center w-[60px] h-[60px] p-0 rounded-lg border-0 bg-transparent ${transparent ? "text-white hover:bg-white/10" : "text-foreground hover:bg-foreground/5"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X style={{ width: 40, height: 40 }} /> : <Menu style={{ width: 40, height: 40 }} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className={`sm:hidden py-4 border-t space-y-1 ${transparent ? "border-white/10" : "border-border"}`}>
            <Button
              asChild
              variant="ghost"
              className={`w-full justify-start font-display ${
                transparent ? "text-white/80 hover:text-white hover:bg-white/10" : "text-foreground/80 hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              <a
                href="/campaign/"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-nav-campaign"
              >
                Campaign
              </a>
            </Button>
            <Link href="/events" onClick={() => setMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                className={`w-full justify-start font-display ${
                  transparent ? "text-white/80 hover:text-white hover:bg-white/10" : "text-foreground/80 hover:text-foreground hover:bg-foreground/5"
                }`}
                data-testid="link-mobile-nav-events"
              >
                Events
              </Button>
            </Link>
            <Link href="/press" onClick={() => setMobileMenuOpen(false)}>
              <Button
                variant="ghost"
                className={`w-full justify-start font-display ${
                  transparent ? "text-white/80 hover:text-white hover:bg-white/10" : "text-foreground/80 hover:text-foreground hover:bg-foreground/5"
                }`}
                data-testid="link-mobile-nav-press"
              >
                Press
              </Button>
            </Link>
            <Button
              asChild
              variant="ghost"
              className={`w-full justify-start font-display ${
                transparent ? "text-white/80 hover:text-white hover:bg-white/10" : "text-foreground/80 hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              <a
                href="/campaign/#join"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-nav-signup"
              >
                Join the Movement
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              className={`w-full justify-start font-display ${
                transparent ? "text-white/80 hover:text-white hover:bg-white/10" : "text-foreground/80 hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              <a
                href="/support/"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-nav-support"
              >
                Support: Get the Shirt
              </a>
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}
