import { Link, useLocation } from "wouter";
import { ChevronDown, Menu, X, Shirt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import logoWhite from "@assets/POP_PLACEHOLDER_LOGO_WHITE.svg";
import logoDark from "@assets/POP_PLACEHOLDER_LOGO.svg";
import { JOIN_PAGE_ENABLED } from "@/lib/siteFeatures";

// The campaign menu behind the caret: the same links as the bar on /campaign/.
// The static pages have the same list in client/public/pay/camp-menu.js -- change both together.
const CAMPAIGN_LINKS = [
  { label: "Demands", href: "/campaign/#demands" },
  { label: "Toolkit", href: "/campaign/toolkit/" },
  { label: "Endorse", href: "/campaign/endorse/" },
  { label: "Champions", href: "/campaign/#champions" },
  { label: "Join", href: "/campaign/#join" },
];

export function Navigation() {
  const [location, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [campaignOpen, setCampaignOpen] = useState(false);
  const [mobileCampaignOpen, setMobileCampaignOpen] = useState(false);
  const campaignRef = useRef<HTMLDivElement>(null);
  const campaignButtonRef = useRef<HTMLButtonElement>(null);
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

  useEffect(() => {
    if (!campaignOpen) return;
    const closeIfOutside = (e: Event) => {
      if (!campaignRef.current?.contains(e.target as Node)) setCampaignOpen(false);
    };
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setCampaignOpen(false);
      campaignButtonRef.current?.focus();
    };
    document.addEventListener("click", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("click", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [campaignOpen]);

  const transparent = isJoinPage || ((isHomePage) && !scrolled && !mobileMenuOpen);

  // The full row of links needs about 960px; below that the menu button takes over.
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

          <div className="hidden min-[960px]:flex items-center gap-1.5 lg:gap-3">
            <div ref={campaignRef} className="relative flex items-center">
              <a
                href="/campaign/"
                className={`font-display text-sm transition-colors ${transparent ? "text-white/70 hover:text-white" : "text-foreground/70 hover:text-foreground"}`}
                data-testid="link-nav-campaign"
              >
                CAMPAIGN
              </a>
              <button
                ref={campaignButtonRef}
                type="button"
                onClick={() => setCampaignOpen(!campaignOpen)}
                className={`flex items-center justify-center w-6 lg:w-7 h-9 p-0 border-0 bg-transparent transition-colors ${transparent ? "text-white/70 hover:text-white" : "text-foreground/70 hover:text-foreground"}`}
                aria-label="Campaign menu"
                aria-expanded={campaignOpen}
                aria-controls="campaign-menu"
                data-testid="button-nav-campaign-menu"
              >
                <ChevronDown className={`w-4 h-4 transition-transform ${campaignOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {campaignOpen && (
                <div
                  id="campaign-menu"
                  className="absolute -left-2.5 top-full z-20 mt-1.5 min-w-[200px] rounded-lg border border-border bg-background p-2 shadow-lg"
                >
                  {CAMPAIGN_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setCampaignOpen(false)}
                      className="block rounded-md px-3 py-2.5 font-display text-sm text-foreground hover:bg-foreground/5"
                      data-testid={`link-nav-campaign-${item.label.toLowerCase()}`}
                    >
                      {item.label.toUpperCase()}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <Link
              href="/events"
              className={`font-display text-sm transition-colors ${transparent ? "text-white/70 hover:text-white" : "text-foreground/70 hover:text-foreground"}`}
              data-testid="link-nav-events"
            >
              EVENTS
            </Link>
            <a
              href="/resources/"
              className={`font-display text-sm transition-colors ${transparent ? "text-white/70 hover:text-white" : "text-foreground/70 hover:text-foreground"}`}
              data-testid="link-nav-resources"
            >
              RESOURCES
            </a>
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
            className={`min-[960px]:hidden relative z-10 flex items-center justify-center w-[60px] h-[60px] p-0 rounded-lg border-0 bg-transparent ${transparent ? "text-white hover:bg-white/10" : "text-foreground hover:bg-foreground/5"}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X style={{ width: 40, height: 40 }} /> : <Menu style={{ width: 40, height: 40 }} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className={`min-[960px]:hidden max-h-[calc(100dvh-7.5rem)] overflow-y-auto py-4 border-t space-y-1 ${transparent ? "border-white/10" : "border-border"}`}>
            <div className="flex items-center">
              <Button
                asChild
                variant="ghost"
                className={`flex-1 justify-start font-display ${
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
              <button
                type="button"
                onClick={() => setMobileCampaignOpen(!mobileCampaignOpen)}
                className="flex items-center justify-center w-11 h-11 p-0 border-0 bg-transparent text-foreground/80 hover:text-foreground"
                aria-label="Campaign menu"
                aria-expanded={mobileCampaignOpen}
                aria-controls="mobile-campaign-menu"
                data-testid="button-mobile-nav-campaign-menu"
              >
                <ChevronDown className={`w-5 h-5 transition-transform ${mobileCampaignOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
            </div>
            {mobileCampaignOpen && (
              <div id="mobile-campaign-menu" className="ml-4 border-l-2 border-border pl-2">
                {CAMPAIGN_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-md px-3 py-2.5 font-display text-sm text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                    data-testid={`link-mobile-nav-campaign-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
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
            <Button
              asChild
              variant="ghost"
              className={`w-full justify-start font-display ${
                transparent ? "text-white/80 hover:text-white hover:bg-white/10" : "text-foreground/80 hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              <a
                href="/resources/"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-nav-resources"
              >
                Resources
              </a>
            </Button>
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
