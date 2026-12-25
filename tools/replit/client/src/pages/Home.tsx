import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { JOIN_PAGE_ENABLED } from "@/lib/siteFeatures";
import { Play, X, ChevronRight } from "lucide-react";
import { eventItems } from "./Media";
import thumbProvidersSpeakOut from "@assets/IG_THUMBNAILS_TEMPLATE_2_1776174231461.PNG";
import thumbFightContinues from "@assets/IG_THUMBNAILS_TEMPLATE_(2)_1776174269577.png";
import thumbStandingUp from "@assets/IG_THUMBNAILS_TEMPLATE_(4)_1776174580605.jpg";

const heroVideoSrc = "/videos/hero.mp4";
import eceotmLogo from "@assets/ECE_TRANSPARENT.png";
import aqeLogo from "@assets/AQE_TRANSPARENT.svg";
import nyccLogo from "@assets/NYCC_TRANSPARENT.svg";
import mtrnyLogo from "@assets/MTRNY_BLACK.png";
import citizenActionLogo from "@assets/CITIZENACTION_PARTNER.png";
import uftLogo from "@assets/UFT_PARTNER.svg";
import cornellLogo from "@assets/WORKER_INSTITUTE.svg";
import ucccLogo from "@assets/NYCCLC_TRANSPARENT.png";
import lasDonasLogo from "@assets/LAS_DONAS_PARTNER.svg";
import actionLabLogo from "@assets/TAL_LOGO.svg";
import cweLogo from "@assets/CWE_TRANSPARENT.png";
import nyuccLogo from "@assets/NY_Union_Child_Care_Coalition_Logo_UPDATE_(1)_1773592888985.png";
import cseaVoiceLogo from "@assets/csea-voice-home.png";
import dc37Logo from "@assets/dc37-logo-trimmed.png";
import momsRisingLogo from "@assets/momsrising-home.png";
import empireLogo from "@assets/empire-home.png";
import dccLogo from "@assets/dcc.png";
import wnyccatLogo from "@assets/wnyccat.png";

import thumbDontPlay from "@assets/3_1773417154240.jpg";
import thumbGeovannie from "@assets/GEOVANNIE_1773078371091.jpg";
import thumbMercedes from "@assets/4_1773417261987.jpg";
import thumbCityHall from "@assets/IG_THUMBNAILS_TEMPLATE_(14)_1773418746882.jpg";
import thumbAlbany from "@assets/IG_THUMBNAILS_TEMPLATE_(15)_1773419042140.jpg";
import thumbTaxRich from "@assets/IG_THUMBNAILS_TEMPLATE_1773413775254.jpg";
import thumbPriorities from "@assets/IG_THUMBNAILS_TEMPLATE_(6)_1777385756254.png";
import thumbImagineDay from "@assets/240824_YT_THUMBNAILS_(5)_1779111331103.png";
import thumbMamdani from "@assets/IG_THUMBNAILS_TEMPLATE_(23)_1785952509649.png";
import thumbMamdaniSpeak from "@assets/IG_THUMBNAILS_TEMPLATE_(24)_1785952582694.png";
import thumbConvention from "@assets/IG_THUMBNAILS_TEMPLATE_(25)_1785953002376.png";
import thumbConvention2 from "@assets/IG_THUMBNAILS_TEMPLATE_(22)_1785953290416.png";
import thumbAlignmentTable from "@assets/IG_THUMBNAILS_TEMPLATE_(2)_1791300759668.png";
import thumbWaitlistWin from "@assets/IG_THUMBNAILS_TEMPLATE_(3)_1791554271055.png";
import popLogoWhite from "@assets/POP_PLACEHOLDER_LOGO_WHITE.svg";

const rotatingLines = [
  "LIVING WAGES",
  "NO WAITLISTS",
  "FAMILY CHILD CARE",
  "COMMUNITY CARE",
];

const videoItems: { id: string; title: string; url: string; thumbnail?: string; logo?: boolean }[] = [
  { id: "20", title: "10,000 Families Off The Waitlist", url: "https://youtu.be/Rwm2MmrMomE", thumbnail: thumbWaitlistWin },
  { id: "18", title: "NYCAT RECAP", url: "https://youtu.be/tp8NJqEt3Lg", thumbnail: thumbAlignmentTable, logo: true },
  { id: "19", title: "Providers, Unions, and Child Care Allies Fight for Pay Justice", url: "https://youtu.be/JRwu67HLrhY", thumbnail: thumbAlignmentTable, logo: true },
  { id: "13", title: "Providers Organized for Power", url: "https://youtube.com/shorts/xWo9BuisIbw", logo: true },
  { id: "14", title: "Providers Meet with Mayor Mamdani", url: "https://youtube.com/shorts/HJacYlo8eKU", thumbnail: thumbMamdani },
  { id: "15", title: "Mayor Mamdani listens to the struggles of Providers", url: "https://youtu.be/rF7jlst-H7c", thumbnail: thumbMamdaniSpeak },
  { id: "16", title: "National Child Care Convention", url: "https://youtube.com/shorts/dtkCC9FBK0c", thumbnail: thumbConvention },
  { id: "17", title: "National Child Care Convention", url: "https://youtube.com/shorts/Ip3K1A-OMjo", thumbnail: thumbConvention2 },
  { id: "0", title: "Imagine A Day Without Childcare", url: "https://youtu.be/SuZ1wJBX5e4", thumbnail: thumbImagineDay },
  { id: "1", title: "Don't Play Games with Our Children", url: "https://www.youtube.com/shorts/lfSCs8BMDdI", thumbnail: thumbDontPlay },
  { id: "2", title: "Why Families Need Vouchers", url: "https://www.youtube.com/shorts/oC69FcMzXuE", thumbnail: thumbMercedes },
  { id: "3", title: "62,000 Families at Risk", url: "https://www.youtube.com/shorts/VP2eLfq7UFU", thumbnail: thumbCityHall },
  { id: "4", title: "Providers at the Capitol", url: "https://www.youtube.com/watch?v=Ltx8TFdEx5g", thumbnail: thumbAlbany },
  { id: "5", title: "Tax the Rich for Child Care", url: "https://youtu.be/2XLupmyJZEg", thumbnail: thumbTaxRich },
  { id: "6", title: "We Need These Day Care to Survive", url: "https://youtu.be/IVCtjM9mnrM" },
  { id: "7", title: "Providers Demand Inclusion in the State Budget", url: "https://youtu.be/Hr3aS__txiE" },
  { id: "8", title: "Providers Call on Their Leaders", url: "https://youtu.be/PqtTZ_9x2_k" },
  { id: "9", title: "Tax The Rich", url: "https://youtube.com/shorts/e0O_vZjTkok", thumbnail: thumbProvidersSpeakOut },
  { id: "10", title: "Providers are Essential", url: "https://youtube.com/shorts/sVq6QQ5RrQ4", thumbnail: thumbFightContinues },
  { id: "11", title: "Whose Side Are You On?", url: "https://youtube.com/shorts/nNIAY1Lq7is", thumbnail: thumbStandingUp },
  { id: "12", title: "Child Care is about Priorities", url: "https://youtube.com/shorts/ex7g41NrjD4", thumbnail: thumbPriorities },
];

const memberOrgs: { name: string; logo?: string; size?: string; noFilter?: boolean; label?: string; alt?: string; url?: string }[] = [
  { name: "Early Childhood Educators On The Move", logo: eceotmLogo, size: "h-[90px]", url: "https://www.eceonthemove.com/" },
  { name: "Alliance for Quality Education", logo: aqeLogo, size: "h-[100px]", url: "https://www.aqeny.org/" },
  { name: "New York Communities for Change", logo: nyccLogo, size: "h-[76px] sm:h-[85px]", url: "https://nycommunities.org/" },
  { name: "Make the Road New York", logo: mtrnyLogo, size: "h-[70px]", url: "https://maketheroadny.org/" },
  { name: "Citizen Action of New York", logo: citizenActionLogo, size: "h-[80px]", url: "https://citizenactionny.org/" },
  { name: "United Federation of Teachers", logo: uftLogo, size: "h-[85px]", url: "https://www.uft.org/" },
  { name: "Cornell Worker Institute", logo: cornellLogo, size: "h-[121px]", url: "https://www.ilr.cornell.edu/worker-institute" },
  { name: "Las Donas", logo: lasDonasLogo, size: "h-[92px]", url: "https://lasdonas.org/" },
  { name: "The Action Lab", logo: actionLabLogo, size: "h-[76px] sm:h-[85px]", url: "https://www.actionlabny.org/" },
  { name: "Consortium for Worker Education", logo: cweLogo, size: "h-[80px]", label: "Consortium for Worker Education", url: "https://www.cwe.org/" },
  { name: "NY Union Child Care Coalition", logo: nyuccLogo, size: "h-[130px]", url: "https://nycclc.org/news/labor-leaders-child-care-advocates-and-providers-come" },
  { name: "CSEA VOICE", logo: cseaVoiceLogo, size: "h-[110px]", alt: "CSEA VOICE", url: "https://cseany.org/" },
  { name: "DC 37 AFSCME", logo: dc37Logo, size: "h-[70px]", alt: "DC 37, AFSCME", url: "https://www.dc37.net/" },
  { name: "MomsRising", logo: momsRisingLogo, size: "h-[100px]", alt: "MomsRising", url: "https://www.momsrising.org/" },
  { name: "Empire State Campaign for Child Care", logo: empireLogo, size: "h-[55px]", alt: "Empire State Campaign for Child Care", url: "https://empirestatechildcare.org/" },
  { name: "Day Care Council of New York", logo: dccLogo, size: "h-[80px]", alt: "Day Care Council of New York", url: "https://www.dccnyinc.org/" },
  { name: "Western New York Child Care Action Team", logo: wnyccatLogo, size: "h-[110px]", alt: "Western New York Child Care Action Team (WNY CCAT)", url: "https://www.facebook.com/WNYCCAT/" },
];

function getEmbedUrl(url: string): string {
  if (url.includes("youtube.com/shorts/")) {
    const id = url.split("/shorts/")[1]?.split("?")[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes("youtube.com/watch")) {
    const id = new URL(url).searchParams.get("v");
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1]?.split("?")[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  return url;
}

function getThumbnail(url: string): string {
  let videoId = "";
  if (url.includes("youtube.com/shorts/")) {
    videoId = url.split("/shorts/")[1]?.split("?")[0] || "";
  } else if (url.includes("youtube.com/watch")) {
    videoId = new URL(url).searchParams.get("v") || "";
  } else if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1]?.split("?")[0] || "";
  }
  return videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : "";
}

function isShort(url: string): boolean {
  return url.includes("youtube.com/shorts/");
}

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % rotatingLines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-black">
      <video
        src={heroVideoSrc}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-20 mb-[12vh] mt-[max(20vh,7.5rem)] sm:mt-[8.5rem]">
        <div className="font-display text-left" data-testid="text-hero-title">
          <div className="text-[2.5rem] sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.15]">
            <h1 className="text-white">
              <span className="block">UNIVERSAL</span>
              <span className="block">CHILD CARE IS...</span>
            </h1>
            <div className="relative min-h-[3.6em] sm:min-h-[2.3em]">
              {rotatingLines.map((line, i) => (
                <span
                  key={i}
                  className={`absolute left-0 top-0 text-primary transition-all duration-700 ${
                    i === activeIndex
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  data-testid={`text-hero-line-${i}`}
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className="text-white text-xl sm:text-2xl lg:text-3xl max-w-3xl leading-relaxed mt-6 font-medium" data-testid="text-hero-description">POP is a coalition of child care providers, parents, unions, policy advocates and communities organizing to win universal child care with thriving wages for providers.</p>
      </div>
    </section>
  );
}

function VideoGallery() {
  const [lightboxVideo, setLightboxVideo] = useState<typeof videoItems[0] | null>(null);

  useEffect(() => {
    if (lightboxVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightboxVideo]);

  const scrollRef = useRef<HTMLDivElement>(null);

  const [isHovering, setIsHovering] = useState(false);
  const scrollPosRef = useRef(0);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    let animationId: number;

    const step = () => {
      if (container && !container.dataset.paused) {
        scrollPosRef.current += 0.25;
        const half = container.scrollWidth / 2;
        if (half > 0 && scrollPosRef.current >= half) {
          scrollPosRef.current -= half;
        }
        container.scrollLeft = scrollPosRef.current;
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      if (!container.dataset.paused) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        container.scrollLeft += e.deltaX;
        const half = container.scrollWidth / 2;
        if (half > 0) {
          if (container.scrollLeft >= half) {
            container.scrollLeft -= half;
          } else if (container.scrollLeft < 0) {
            container.scrollLeft += half;
          }
        }
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, []);

  const handleCarouselEnter = () => {
    setIsHovering(true);
    if (scrollRef.current) scrollRef.current.dataset.paused = "true";
  };
  const handleCarouselLeave = () => {
    setIsHovering(false);
    if (scrollRef.current) {
      scrollPosRef.current = scrollRef.current.scrollLeft;
      delete scrollRef.current.dataset.paused;
    }
  };


  const duplicatedVideos = [...videoItems, ...videoItems];

  return (
    <section className="py-16 sm:py-24 bg-background scroll-mt-24" id="videos">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-foreground mb-8" data-testid="text-videos-title">
          MOMENTS IN ACTION
        </h2>
      </div>

      <div
        className="relative group/carousel"
        onMouseEnter={handleCarouselEnter}
        onMouseLeave={handleCarouselLeave}
        onTouchStart={() => { if (scrollRef.current) scrollRef.current.dataset.paused = "true"; }}
        onTouchEnd={() => { if (scrollRef.current) { scrollPosRef.current = scrollRef.current.scrollLeft; delete scrollRef.current.dataset.paused; } }}
      >
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto px-6 sm:px-12 scrollbar-hide"
        style={{ scrollBehavior: "auto", WebkitOverflowScrolling: "touch" }}
      >
        {duplicatedVideos.map((video, idx) => (
          <div key={`${video.id}-${idx}`} className="flex flex-col shrink-0 w-[200px] sm:w-[240px] lg:w-[280px]">
            <div
              onClick={() => setLightboxVideo(video)}
              className="relative overflow-hidden group cursor-pointer border border-foreground/10 aspect-[9/16]"
              data-testid={`video-card-${video.id}`}
            >
              <img
                src={video.thumbnail || getThumbnail(video.url)}
                alt={video.title}
                className={`w-full h-full object-cover transition-transform duration-300 ${video.logo ? "scale-[1.15] group-hover:scale-[1.2]" : "group-hover:scale-105"}`}
              />
              {video.logo && (
                <div className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none">
                  <img
                    src={popLogoWhite}
                    alt="Providers Organized for Power"
                    className="w-full drop-shadow-lg"
                  />
                </div>
              )}
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                <Play className="w-10 h-10 text-white fill-white" />
              </div>
            </div>
            <p className="font-display text-foreground text-sm sm:text-base mt-2 text-center" data-testid={`video-label-${video.id}`}>
              {video.title}
            </p>
          </div>
        ))}
      </div>
      </div>
      {lightboxVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setLightboxVideo(null)}
          data-testid="lightbox-overlay"
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:text-primary z-50"
            onClick={() => setLightboxVideo(null)}
            data-testid="button-lightbox-close"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </Button>
          <div
            className={`relative ${isShort(lightboxVideo.url) ? "w-[min(360px,90vw)] aspect-[9/16]" : "w-[min(900px,90vw)] aspect-video"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`${getEmbedUrl(lightboxVideo.url)}?autoplay=1`}
              className="w-full h-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}

type MemberOrg = (typeof memberOrgs)[number];

// Split the logos into rows of nearly equal length so the group keeps an even,
// rectangular shape (never a lone logo on the last row). maxPerRow is the usual
// number per row at that screen width; if an even split would still leave a row
// of one, one row gets an extra logo instead. The longer rows are spread evenly
// through the group (e.g. 17 logos at 4 across: 3-4-3-4-3), and every row spans
// the full width.
function balancedRows<T>(items: T[], maxPerRow: number): T[][] {
  const n = items.length;
  if (n === 0) return [];
  let rowCount = Math.ceil(n / maxPerRow);
  if (rowCount > 1 && Math.floor(n / rowCount) < 2) rowCount = Math.floor(n / maxPerRow);
  const sizes = Array(rowCount).fill(Math.floor(n / rowCount));
  const extra = n % rowCount;
  for (let k = 0; k < extra; k++) sizes[Math.floor(((k + 0.5) * rowCount) / extra)]++;
  const rows: T[][] = [];
  let i = 0;
  for (const size of sizes) {
    rows.push(items.slice(i, i + size));
    i += size;
  }
  return rows;
}

function MemberLogo({ org }: { org: MemberOrg }) {
  if (!org.logo) {
    return (
      <span className="text-foreground/80 text-sm font-medium text-center leading-snug">
        {org.name}
      </span>
    );
  }
  const logo = (
    <div className="flex flex-col items-center gap-1">
      <img src={org.logo} alt={org.alt || org.name} className={`${org.size || "h-[60px]"} w-auto max-w-full object-contain ${org.noFilter ? "" : "logo-foreground"}`} />
      {org.label && (
        <span className="text-foreground/70 text-[10px] sm:text-xs font-medium tracking-wide uppercase text-center leading-tight">{org.label}</span>
      )}
    </div>
  );
  return org.url ? (
    <a href={org.url} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-70">
      {logo}
    </a>
  ) : logo;
}

// One layout per screen width: 2 per row on phones, 3 on tablets, 4 on desktop.
const memberLayouts: { maxPerRow: number; className: string }[] = [
  { maxPerRow: 2, className: "flex sm:hidden" },
  { maxPerRow: 3, className: "hidden sm:flex md:hidden" },
  { maxPerRow: 4, className: "hidden md:flex" },
];

function MembersSection() {
  return (
    <section className="py-16 sm:py-24 bg-secondary scroll-mt-24" id="members">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-foreground mb-12" data-testid="text-members-title">
          POP MEMBERS
        </h2>
        {memberLayouts.map(({ maxPerRow, className }) => (
          <div key={maxPerRow} className={`${className} flex-col gap-4`} data-layout={maxPerRow}>
            {balancedRows(memberOrgs, maxPerRow).map((row, r) => {
              return (
                <div key={r} className="flex justify-center gap-4">
                  {row.map((org) => (
                    <div
                      key={org.name}
                      className="flex items-center justify-center min-h-[120px] p-4"
                      style={{ width: `calc(${100 / row.length}% - 1rem)` }}
                      data-testid={maxPerRow === 4 ? `member-org-${org.name.replace(/\s+/g, "-").toLowerCase()}` : undefined}
                    >
                      {/* Logos keep the size they'd have in a full row, so a shorter row spreads out instead of growing. */}
                      <div className="flex items-center justify-center" style={{ width: `${Math.min(100, (row.length / maxPerRow) * 100)}%` }}>
                        <MemberLogo org={org} />
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

// Latest news, shown first on the homepage. Swap in the next item when there's newer news.
function NewsSection() {
  return (
    <section id="news" className="py-14 sm:py-20 bg-background" aria-labelledby="news-title">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <div className="mb-8 border-t-4 border-primary pt-5">
          <span className="font-display text-xs sm:text-sm text-primary tracking-[0.2em] uppercase">News</span>
          <h2 id="news-title" className="mt-2 font-display text-3xl sm:text-4xl text-foreground">
            ANNOUNCEMENT OF THE SHIRLEY CHISHOLM EARLY CHILDHOOD EDUCATOR PAY EQUITY ACT
          </h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-[minmax(0,260px)_1fr] sm:items-center">
          <a href="/pay-equity-act/" className="block max-w-[260px] border border-foreground/15 shadow-md transition-transform hover:-translate-y-1" aria-label="Read the policy proposal">
            <img src="/pay-equity-act/cover.jpg" alt="Cover of the policy proposal: Shirley Chisholm ECE Pay Equity Act" width={765} height={990} className="block w-full h-auto" />
          </a>
          <div>
            <p className="font-display text-sm uppercase tracking-wide text-primary">Announced December 2, 2026</p>
            <p className="mt-3 text-lg leading-relaxed text-foreground/85 max-w-2xl">
              On Shirley Chisholm&rsquo;s 102nd birthday, providers, parents and elected champions announced the Shirley Chisholm Early Childhood Educator Pay Equity Act, which would create a statewide salary scale and career ladder for child care educators in every setting. Read the policy proposal from the Empire State Campaign for Child Care and POP.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/pay-equity-act/" className="inline-flex min-h-12 items-center gap-2 bg-primary px-6 font-display text-sm uppercase tracking-wider text-primary-foreground hover:opacity-90">
                Read the proposal <ChevronRight className="h-4 w-4" />
              </a>
              <a href="/pay-equity-act/shirley-chisholm-ece-pay-equity-act.pdf" download className="inline-flex min-h-12 items-center gap-2 border-2 border-primary px-6 font-display text-sm uppercase tracking-wider text-primary hover:text-foreground hover:border-foreground">
                Download the PDF
              </a>
            </div>
            <a href="/releases/pay-our-providers-launch/" className="mt-5 inline-flex items-center gap-2 font-display text-xs uppercase tracking-wider text-foreground hover:text-primary">
              Read the launch press release <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Upcoming events from the events list. Each one drops off the homepage once its date
// has passed, and the whole section hides when nothing is coming up.
function ComingUpSection() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = eventItems
    .filter((event) => {
      if (event.status !== "upcoming") return false;
      const eventDate = new Date(event.date);
      if (Number.isNaN(eventDate.getTime())) return false;
      eventDate.setHours(0, 0, 0, 0);
      return eventDate >= today;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  if (upcoming.length === 0) return null;

  return (
    <section id="coming-up" className="pb-14 sm:pb-20 bg-background" aria-labelledby="coming-up-title">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <div className="mb-6 border-t-4 border-primary pt-5">
          <span className="font-display text-xs sm:text-sm text-primary tracking-[0.2em] uppercase">On the calendar</span>
          <h2 id="coming-up-title" className="mt-2 font-display text-3xl sm:text-4xl text-foreground">COMING UP</h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {upcoming.map((event) => (
            <article key={event.id} className="grid gap-3 py-5 sm:grid-cols-[170px_1fr_auto] sm:items-center sm:gap-6">
              <div className="font-display text-sm uppercase tracking-wide text-primary">
                {event.date}{event.time ? <span className="block text-xs normal-case tracking-normal text-foreground/55">{event.time}</span> : null}
              </div>
              <div>
                <h3 className="font-display text-lg leading-snug text-foreground">{event.title}</h3>
                {event.location && <p className="mt-1 text-sm text-foreground/60">{event.location}</p>}
              </div>
              {event.link && event.linkLabel && (
                <a href={event.link} target={event.openLinkInNewTab ? "_blank" : undefined} rel={event.openLinkInNewTab ? "noreferrer" : undefined} className="inline-flex min-h-10 items-center gap-2 font-display text-xs uppercase tracking-wider text-foreground hover:text-primary">
                  {event.linkLabel}<ChevronRight className="h-4 w-4" />
                </a>
              )}
            </article>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/events" className="inline-flex items-center gap-2 font-display text-sm uppercase tracking-wider text-primary hover:text-foreground">
            See all events <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <HeroSection />
      <NewsSection />
      <ComingUpSection />
      <VideoGallery />
      <MembersSection />

      <section className="py-16 sm:py-20 bg-[#1a1a1a] text-center">
        <div className="max-w-6xl mx-auto px-6 sm:px-12">
          {JOIN_PAGE_ENABLED && (
            <Link href="/join">
              <Button
                className="font-display text-lg sm:text-xl w-full sm:w-auto px-8 sm:px-10 py-7"
                data-testid="button-join-movement"
              >
                JOIN THE MOVEMENT
              </Button>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
