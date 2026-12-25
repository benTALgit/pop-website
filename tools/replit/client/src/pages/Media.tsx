import { useState, useCallback, useEffect } from "react";
import { Link } from "wouter";
import { Newspaper, FileText, Calendar, MapPin, ExternalLink, Play, ImageIcon, ChevronLeft, ChevronRight, X, ArrowRight } from "lucide-react";
import imagine1 from "@assets/Still_2026-05-11_123339_1.14.1_1779109437686.jpg";
import imagine2 from "@assets/Still_2026-05-11_123339_1.16.1_1779109437686.jpg";
import imagine3 from "@assets/Still_2026-05-11_123339_1.17.1_1779109437686.jpg";
import imagine4 from "@assets/Still_2026-05-11_123339_1.19.1_1779109437686.jpg";
import imagine5 from "@assets/Still_2026-05-11_123339_1.21.1_1779109437687.jpg";
import imagine6 from "@assets/Still_2026-05-11_123339_1.23.1_1779109437687.jpg";
import imagine7 from "@assets/Still_2026-05-11_123339_1.24.1_1779109437687.jpg";
import imagine8 from "@assets/Still_2026-05-11_123339_1.24.2_1779109437687.jpg";
import imagine9 from "@assets/Still_2026-05-11_123339_1.25.1_1779109437687.jpg";
import imagine10 from "@assets/Still_2026-05-11_123339_1.27.1_1779109437688.jpg";
import imagine11 from "@assets/Still_2026-05-11_123339_1.27.2_1779109437688.jpg";
import imagine12 from "@assets/Still_2026-05-11_123339_1.27.3_1779109437688.jpg";
import imagine13 from "@assets/Still_2026-05-11_123339_1.27.4_1779109437688.jpg";
import imagine14 from "@assets/Still_2026-05-11_123339_1.27.5_1779109437688.jpg";
import imagine15 from "@assets/Still_2026-05-11_123339_1.27.6_1779109437688.jpg";
import imagine16 from "@assets/Still_2026-05-11_123339_1.27.7_1779109437689.jpg";
import imagine17 from "@assets/Still_2026-05-11_123339_1.28.1_1779109437689.jpg";
import imagine18 from "@assets/Still_2026-05-11_123339_1.29.1_1779109437689.jpg";
import imagine19 from "@assets/Still_2026-05-11_123339_1.30.1_1779109437689.jpg";
import imagine20 from "@assets/Still_2026-05-11_123339_1.32.1_1779109437689.jpg";
import imagineVideoPoster from "@assets/240824_YT_THUMBNAILS_(6)_1779111417573.png";

import heastie1 from "@assets/default_1.47.1_1776272508157.jpg";
import heastie2 from "@assets/default_1.18.1_1776272508156.jpg";
import heastie3 from "@assets/default_1.5.1_1776272508156.jpg";
import heastie4 from "@assets/default_1.10.1_1776272508156.jpg";
import heastie5 from "@assets/default_1.26.1_1776272508156.jpg";
import heastie6 from "@assets/default_1.28.1_1776272508156.jpg";
import tour1 from "@assets/Still_2026-06-03_100354_2.32.1_1785955059769.png";
import tour2 from "@assets/Still_2026-06-03_100354_2.36.1_1785955059769.png";
import tour3 from "@assets/Still_2026-06-03_100354_2.37.1_1785955059769.png";
import tour4 from "@assets/Still_2026-06-03_100354_2.38.1_1785955059769.png";
import tour5 from "@assets/Still_2026-06-03_100354_2.39.1_1785955059769.png";
import tour6 from "@assets/Still_2026-06-03_100354_2.40.1_1785955059769.png";
import tour7 from "@assets/Still_2026-06-03_100354_2.41.1_1785955059770.png";
import tour8 from "@assets/Still_2026-06-03_100354_2.42.1_1785955059770.png";
import tour9 from "@assets/Still_2026-06-03_100354_2.43.1_1785955059770.png";
import tour10 from "@assets/Still_2026-06-03_100354_2.44.1_1785955059770.png";
import tour11 from "@assets/Still_2026-06-03_100354_2.45.1_1785955059770.png";
import tour12 from "@assets/Still_2026-06-03_100354_2.46.1_1785955059770.png";
import tour13 from "@assets/Still_2026-06-03_100354_2.47.1_1785955059770.png";
import tour14 from "@assets/Still_2026-06-03_100354_2.49.1_1785955059770.png";
import tour15 from "@assets/Still_2026-06-03_100354_2.50.1_1785955059771.png";
import tour16 from "@assets/Still_2026-06-03_100354_2.52.1_1785955059771.png";
import tour17 from "@assets/Still_2026-06-03_100354_2.54.1_1785955059771.png";
import tour18 from "@assets/Still_2026-06-03_100354_2.55.1_1785955059771.png";
import tour19 from "@assets/Still_2026-06-03_100354_2.56.1_1785955059771.png";
import tour20 from "@assets/Still_2026-06-03_100354_2.59.1_1785955059772.png";
import wht1 from "@assets/Still_2026-06-23_123258_1.6.1_1785955388233.png";
import wht2 from "@assets/Still_2026-06-23_123258_1.8.1_1785955388234.png";
import wht3 from "@assets/Still_2026-06-23_123258_1.21.1_1785955388234.png";
import wht4 from "@assets/Still_2026-06-23_123258_1.27.1_1785955388234.png";
import wht5 from "@assets/Still_2026-06-23_123258_1.28.1_1785955388234.png";
import wht7 from "@assets/Still_2026-06-23_123258_1.29.2_1785955388234.png";
import wht8 from "@assets/Still_2026-06-23_123258_1.34.1_1785955388234.png";
import wht10 from "@assets/Still_2026-06-23_130921_1.34.3_1785955388235.png";
import wht11 from "@assets/Still_2026-06-23_130921_1.34.4_1785955388235.png";
import mamdaniPoster1 from "@assets/IG_THUMBNAILS_TEMPLATE_(23)_1785952509649.png";
import mamdaniPoster2 from "@assets/IG_THUMBNAILS_TEMPLATE_(24)_1785952582694.png";
import mam1 from "@assets/Still_2026-06-24_214044_1.4.1_1785955947007.png";
import mam2 from "@assets/Still_2026-06-24_214044_1.5.1_1785955947008.png";
import mam3 from "@assets/Still_2026-06-24_214044_1.18.1_1785955947008.png";
import mam4 from "@assets/Still_2026-06-24_214044_1.20.1_1785955947008.png";
import mam5 from "@assets/Still_2026-06-24_214044_1.20.2_1785955947008.png";
import mam6 from "@assets/Still_2026-06-24_214044_1.22.2_1785955947008.png";
import mam7 from "@assets/Still_2026-06-24_214044_1.22.7_1785955947008.png";
import mam8 from "@assets/Still_2026-06-24_214044_1.22.8_1785955947009.png";
import mam9 from "@assets/Still_2026-06-24_214044_1.22.17_1785955947009.png";
import mam10 from "@assets/Still_2026-06-24_214044_1.22.20_1785955947009.png";
import mam11 from "@assets/Still_2026-06-24_214044_1.22.22_1785955947009.png";
import mam12 from "@assets/Still_2026-06-24_214044_1.22.23_1785955947009.png";
import mam13 from "@assets/Still_2026-06-24_214044_1.22.24_1785955947009.png";
import mam14 from "@assets/Still_2026-06-24_214044_1.26.1_1785955947009.png";
import conventionPoster1 from "@assets/IG_THUMBNAILS_TEMPLATE_(25)_1785953002376.png";
import conventionPoster2 from "@assets/IG_THUMBNAILS_TEMPLATE_(22)_1785953290416.png";
import conv1 from "@assets/4_copy_1785958336500.png";
import conv2 from "@assets/4_1785958336501.png";
import conv3 from "@assets/5_copy_1785958336501.png";
import conv4 from "@assets/5_1785958336501.png";
import conv5 from "@assets/6_copy_1785958336501.png";
import conv6 from "@assets/6_1785958336501.png";
import conv7 from "@assets/7_copy_1785958336502.png";
import conv8 from "@assets/7_1785958336502.png";
import conv9 from "@assets/8_1785958336502.png";
import conv10 from "@assets/9_1785958336502.png";
import conv11 from "@assets/10_1785958336502.png";
import heastie7 from "@assets/default_1.29.1_1776272508157.jpg";
import heastie8 from "@assets/default_1.33.1_1776272508157.jpg";
import heastie9 from "@assets/default_1.35.1_1776272508157.jpg";
import heastie10 from "@assets/default_1.42.1_1776272508157.jpg";
import heastie11 from "@assets/default_1.43.1_1776272508157.jpg";
import heastie12 from "@assets/default_1.45.1_1776272508157.jpg";
import heastie13 from "@assets/default_2.3.1_1776272508158.jpg";
import heastie14 from "@assets/default_2.4.1_1776272508158.jpg";
import heastie15 from "@assets/default_2.9.1_1776272508158.jpg";
import heastie16 from "@assets/default_2.11.1_1776272508158.jpg";
import heastie17 from "@assets/default_2.12.1_1776272508158.jpg";

import hochul1 from "@assets/Still_2026-03-23_153325_1.3.1_1776255020061.jpg";
import hochul2 from "@assets/Still_2026-03-23_153325_1.12.1_1776255020061.jpg";
import hochul3 from "@assets/Still_2026-03-23_153325_1.21.1_1776255020061.jpg";
import hochul4 from "@assets/Still_2026-03-23_153325_1.25.1_1776255020062.jpg";
import hochul5 from "@assets/Still_2026-03-23_153325_3.1.1_1776255020062.jpg";
import hochul6 from "@assets/Still_2026-03-23_153325_3.1.2_1776255020062.jpg";
import hochul7 from "@assets/Still_2026-03-23_153325_3.1.3_1776255020062.jpg";
import hochul8 from "@assets/Still_2026-03-23_153325_3.1.4_1776255020062.jpg";
import hochul9 from "@assets/Still_2026-03-23_153325_3.1.5_1776255020062.jpg";
import hochul10 from "@assets/Still_2026-03-23_153325_3.1.6_1776255020062.jpg";

import taxRich1 from "@assets/260226_ChildCareRally_1_1776255159770.jpg";
import taxRich2 from "@assets/260226_ChildCareRally_2_1776255159770.jpg";
import taxRich3 from "@assets/260226_ChildCareRally_3_1776255159770.jpg";
import taxRich4 from "@assets/260226_ChildCareRally_4_1776255159770.jpg";
import taxRich5 from "@assets/260226_ChildCareRally_5_1776255159771.jpg";
import taxRich6 from "@assets/260226_ChildCareRally_6_1776255159771.jpg";
import taxRich7 from "@assets/260226_ChildCareRally_7_1776255159771.jpg";
import taxRich8 from "@assets/260226_ChildCareRally_8_1776255159771.jpg";
import taxRich9 from "@assets/260226_ChildCareRally_9_1776255159771.jpg";
import taxRich10 from "@assets/260226_ChildCareRally_10_1776255159772.jpg";
import taxRich11 from "@assets/260226_ChildCareRally_11_1776255159772.jpg";

import advocacy1 from "@assets/Bronx_Providers_1_1776255362092.jpg";
import advocacy2 from "@assets/Legislator_Meeting_1_1776255362092.jpg";
import advocacy3 from "@assets/Legislator_Meeting_2_1776255362092.jpg";
import advocacy4 from "@assets/Legislator_Meeting_3_1776255362092.jpg";
import advocacy5 from "@assets/Legislator_Meeting_4_1776255362093.jpg";
import advocacy6 from "@assets/Rally_1_1776255362093.jpg";
import advocacy7 from "@assets/Rally_2_1776255362093.jpg";
import advocacy8 from "@assets/Rally_3_1776255362093.jpg";
import nytArticlePhoto from "@assets/NYT_Articl_e_photo__1776441828288.webp";
import bushwickChildcareMap from "@assets/wp-upload-20260409181722-manual_nyc_childcare_map_001_ac462ad2_1776441855580.jpg";
import mamdaniUES from "@assets/mamdani-top-UES-pwzq-superJumbo.jpg_1776441911706.webp";
import usaTodayArticle from "@assets/USA_Today_Article_1776697968751.webp";
import nytArticle2 from "@assets/NYT_ARTICLE_2_1776698061970.webp";
import mayorPresser01 from "@assets/mayor-presser-2026-10-05-01.jpg";
import mayorPresser02 from "@assets/mayor-presser-2026-10-05-02.jpg";
import mayorPresser03 from "@assets/mayor-presser-2026-10-05-03.jpg";
import mayorPresser04 from "@assets/mayor-presser-2026-10-05-04.jpg";
import mayorPresser05 from "@assets/mayor-presser-2026-10-05-05.jpg";
import mayorPresser06 from "@assets/mayor-presser-2026-10-05-06.jpg";
import mayorPresser07 from "@assets/mayor-presser-2026-10-05-07.jpg";
import mayorPresser08 from "@assets/mayor-presser-2026-10-05-08.jpg";
import mayorPresser09 from "@assets/mayor-presser-2026-10-05-09.jpg";
import mayorPresser10 from "@assets/mayor-presser-2026-10-05-10.jpg";
import nycatPhoto01 from "@assets/nycat-2026-09-28-01.jpg";
import nycatPhoto02 from "@assets/nycat-2026-09-28-02.jpg";
import nycatPhoto03 from "@assets/nycat-2026-09-28-03.jpg";
import nycatPhoto04 from "@assets/nycat-2026-09-28-04.jpg";
import nycatPhoto05 from "@assets/nycat-2026-09-28-05.jpg";
import nycatPhoto06 from "@assets/nycat-2026-09-28-06.jpg";
import nycatPhoto07 from "@assets/nycat-2026-09-28-07.jpg";
import nycatPhoto08 from "@assets/nycat-2026-09-28-08.jpg";
import nycatPhoto09 from "@assets/nycat-2026-09-28-09.jpg";
import nycatPhoto10 from "@assets/nycat-2026-09-28-10.jpg";
import nycatPhoto11 from "@assets/nycat-2026-09-28-11.jpg";
import nycatPhoto12 from "@assets/nycat-2026-09-28-12.jpg";
import laborPathPhoto from "@assets/labor-path-2026-10-20.jpg";

type NewsItem = {
  id: string;
  title: string;
  source: string;
  date: string;
  description: string;
  url?: string;
  thumbnail?: string;
  thumbnailPosition?: string;
};

type PressItem = {
  id: string;
  title: string;
  source: string;
  date: string;
  description: string;
  url?: string;
};

type EventMedia = {
  type: "photo" | "video";
  src: string;
  caption?: string;
  poster?: string;
  vertical?: boolean;
};

type EventItem = {
  id: string;
  status: "upcoming" | "past";
  title: string;
  date: string;
  time?: string;
  location?: string;
  description: string;
  media?: EventMedia[];
  link?: string;
  linkLabel?: string;
  openLinkInNewTab?: boolean;
  fullPageLink?: boolean;
  hideAfterDate?: boolean;
};

export const newsItems: NewsItem[] = [
  {
    id: "n1",
    thumbnail: nytArticlePhoto,
    title: "Should Child Care Be Free for All Families?",
    source: "The New York Times",
    date: "April 10, 2026",
    description: "The New York Times explores the growing national debate over universal child care, spotlighting New York City's bold moves toward making it a reality.",
    url: "https://www.nytimes.com/2026/04/10/learning/should-child-care-be-free-for-all-families.html",
  },
  {
    id: "n2",
    thumbnail: "https://media.nbcnewyork.com/2026/04/GettyImages-2261524067.jpg?quality=85&strip=all&resize=1200,675",
    title: "NYC 2-K Will Be Full-Day and Year-Round",
    source: "NBC New York",
    date: "April 10, 2026",
    description: "Most 2-K seats starting this fall will be full-day and on a full-year schedule, Mayor Zohran Mamdani announced.",
    url: "https://www.nbcnewyork.com/news/local/nyc-2-k-full-day-year-round-schedule-childcare-education-mamdani/6487853/",
  },
  {
    id: "n3",
    thumbnail: bushwickChildcareMap,
    title: "NYC Launches Citywide Childcare Map and Parent Survey",
    source: "Bushwick Daily",
    date: "April 2026",
    description: "New York City launches an interactive childcare map and parent survey to shape the future of universal child care.",
    url: "https://bushwickdaily.com/news/nyc-launches-citywide-childcare-map-and-parent-survey-to-sha/",
  },
  {
    id: "n4",
    thumbnail: "https://bloximages.chicago2.vip.townnews.com/buffalonews.com/content/tncms/assets/v3/editorial/d/0d/d0d994a7-e387-4bdf-8649-eab7710904f6/69dcef9b84f0f.preview.jpg?crop=1763,926,0,124&resize=1200,630&order=crop,resize",
    title: "A Universal Child Care System Could Transform Daily Life",
    source: "Buffalo News",
    date: "April 2026",
    description: "Governor Hochul and the legislature are aligned on building a universal child care system that could transform daily life for families across New York.",
    url: "https://buffalonews.com/opinion/article_d0d994a7-e387-4bdf-8649-eab7710904f6.html",
  },
  {
    id: "n5",
    thumbnail: "https://www.chalkbeat.org/resizer/v2/P7N5N6EMHBBDRBJE7DVCV7WSSM.jpg?smart=true&auth=0d4c81117161d397648f2cf2d9a5e546f482408a9f84044d63c10de2c6ff0b0d&width=1200&height=630",
    title: "NYC Streamlines Child Care Permit Process as Universal Care Expansion Ramps Up",
    source: "Chalkbeat",
    date: "April 7, 2026",
    description: "NYC's new provider dashboard replaces a fragmented child care center permitting process as the city ramps up its universal care expansion.",
    url: "https://www.chalkbeat.org/newyork/2026/04/07/childcare-provider-permit-portal-launch-by-mamdani/",
  },
  {
    id: "n6",
    thumbnail: "https://cdn.abcotvs.com/dip/images/18868024_041026-mamdani-childcare.jpg?w=1600",
    title: "Mayor Mamdani's First 100 Days Highlighted by Expansion of Free 2-K Child Care Programs",
    source: "ABC7 New York",
    date: "April 2026",
    description: "Universal child care has been one of Mayor Zohran Mamdani's biggest feats during his first 100 days in office.",
    url: "https://abc7ny.com/post/mayor-zohran-mamdanis-first-100-days-highlighted-expansion-free-2-child-care-programs/18867471/",
  },
  {
    id: "n7",
    thumbnail: "https://www.governor.ny.gov/sites/default/files/styles/cover_image_660x400_/public/2026-03/Hero-1.jpg?h=a3d5121b&itok=p-ROUlTX",
    title: "Governor Hochul and Mayor Mamdani Announce Major Milestone Toward Launching Free Child Care",
    source: "Governor.ny.gov",
    date: "April 2026",
    description: "Governor Hochul joined Mayor Mamdani to announce the first major milestone in their plan to deliver free child care for two-year-olds in New York City.",
    url: "https://www.governor.ny.gov/news/governor-hochul-and-mayor-mamdani-announce-major-milestone-toward-launching-free-child-care",
  },
  {
    id: "n8",
    thumbnail: "https://ichef.bbci.co.uk/news/1024/branded_news/6173/live/7da0ef90-374b-11f1-bcf0-130930103dc8.jpg",
    title: "Four Takeaways from Zohran Mamdani's First 100 Days in Office",
    source: "BBC",
    date: "April 2026",
    description: "Mamdani has made progress on pledges for free child care and city-owned grocery stores, but many goals remain.",
    url: "https://www.bbc.com/news/articles/czd782pjgq3o",
  },
  {
    id: "n9",
    thumbnail: "https://www.newyorkfamily.com/wp-content/uploads/2026/04/GettyImages-1835188446.jpg?quality=51&w=1200&p=q",
    title: "NYC's Free 2-K Will Run 8 am\u20136 pm, Year-Round",
    source: "New York Family",
    date: "April 2026",
    description: "NYC's new free 2-K program will run 8 am to 6 pm, 260 days a year\u2014giving working parents childcare that actually matches a full workday.",
    url: "https://www.newyorkfamily.com/nycs-free-2-k-will-cover-full-workday/",
  },
  {
    id: "n10",
    thumbnail: "https://api-prod.gothamist.com/images/356345/fill-1200x650|format-webp|webpquality-85/",
    title: "Most of Mamdani's Free Child Care for 2-Year-Olds Will Last All Day and Through Summer",
    source: "Gothamist",
    date: "April 2026",
    description: "Many working parents struggle to find coverage when existing preschool programs end by 3 p.m. and aren't open over the summer.",
    url: "https://gothamist.com/news/most-of-mamdanis-free-child-care-for-2-year-olds-will-last-all-day-and-through-summer",
  },
  {
    id: "n11",
    thumbnail: "https://nysfocus.com/assets/_1200x630_crop_center-center_82_none/CCAP-funding.png?mtime=1774558338",
    title: "Child Care Voucher Enrollment Is Closed in 34 New York Counties",
    source: "New York Focus",
    date: "March 31, 2026",
    description: "New York City's waitlist alone has surged to over 17,000\u2014a tenfold increase in less than a year.",
    url: "https://nysfocus.com/2026/03/31/child-care-vouchers-ccap-applications-waitlist-new-york",
  },
  {
    id: "n12",
    thumbnail: mamdaniUES,
    title: "Mamdani to Open New Child Care Center on the Upper East Side",
    source: "The New York Times",
    date: "March 31, 2026",
    description: "Mayor Mamdani announces a new child care center on the Upper East Side to meet critical demand in the district.",
    url: "https://www.nytimes.com/2026/03/31/nyregion/mamdani-child-care-upper-east-side.html",
  },
  {
    id: "n13",
    thumbnail: "https://i0.wp.com/prospect.org/wp-content/uploads/2026/03/Zohran_Mamdani_Speaking_at_a_DSA_101_Meeting_at_the_Church_of_the_Village_in_NYC.jpg?fit=1280,853&ssl=1",
    title: "Mamdani Announces Free Child Care Program for City Workers",
    source: "The American Prospect",
    date: "March 30, 2026",
    description: "The first free child care program for municipal workers in the city's history would relieve what has become an arduous burden for families.",
    url: "https://prospect.org/2026/03/30/mamdani-announces-free-child-care-program-for-city-workers/",
  },
  {
    id: "n14",
    thumbnail: "https://media.nbcnewyork.com/2026/03/Mamdani-free-childcare.png?resize=1200,675&quality=85&strip=all",
    title: "Mamdani Announces NYC's Free Childcare Pilot Program for Municipal Workers",
    source: "NBC New York",
    date: "March 30, 2026",
    description: "New York City announced its first free childcare pilot program for municipal workers\u2014another step in Mayor Mamdani's plan for universal child care.",
    url: "https://www.nbcnewyork.com/news/local/nyc-announces-free-childcare-pilot-program-municipal-workers/6483272/",
  },
  {
    id: "n15",
    thumbnail: "https://erepublic.brightspotcdn.com/dims4/default/a61d847/2147483647/strip/true/crop/3000x1458+0+542/resize/1440x700!/quality/90/?url=http%3A%2F%2Ferepublic-brightspot.s3.us-west-2.amazonaws.com%2F53%2Fd3%2F684281be40ad96f9c65eb3923a07%2Fus-news-nyc-child-care-zum.jpg",
    title: "New York City Pilots Free Child Care for Municipal Workers",
    source: "Governing",
    date: "March 2026",
    description: "A new on-site center for infants and toddlers marks an early step toward expanding universal child care.",
    url: "https://www.governing.com/policy/new-york-city-pilots-free-child-care-for-municipal-workers",
  },
  {
    id: "n16",
    thumbnail: usaTodayArticle,
    title: "Mamdani, Warren: Affordable Child Care Can Transform the Economy",
    source: "USA Today",
    date: "March 19, 2026",
    description: "Mayor Mamdani and Senator Warren make the case that affordable child care is an economic imperative for American families.",
    url: "https://www.usatoday.com/story/opinion/2026/03/19/warren-mamdani-child-care-costs/89184279007/",
  },
  {
    id: "n17",
    thumbnail: nytArticle2,
    thumbnailPosition: "top",
    title: "Mamdani's 2-K Plan: Free Child Care for NYC's Two-Year-Olds",
    source: "The New York Times",
    date: "March 3, 2026",
    description: "An in-depth look at Mayor Mamdani's ambitious plan to bring free child care for all two-year-olds in New York City.",
    url: "https://www.nytimes.com/2026/03/03/nyregion/mamdani-2k-nyc-child-care.html",
  },
  {
    id: "n18",
    thumbnail: "https://media.newyorker.com/photos/698275a8aa7907cf1c54d03e/16:9/w_1280,c_limit/NYT_Childcare_R3.jpg",
    title: "The People Who Will Actually Make Universal Child Care Happen",
    source: "The New Yorker",
    date: "March 2026",
    description: "A deep look at the providers, organizers, and families on the front lines of building universal child care in New York.",
    url: "https://www.newyorker.com/news/new-york-journal/the-people-who-will-actually-make-universal-child-care-happen",
  },
];

export const pressItems: PressItem[] = [
  {
    id: "p1",
    title: "Bringing Universal Child Care to New York City: Mayor Mamdani Delivers for New York's Cutest in First 100 Days",
    source: "NYC Mayor's Office",
    date: "April 2026",
    description: "Mayor Mamdani announces major steps toward bringing universal child care to New York City as part of the administration's first 100 days agenda.",
    url: "https://www.nyc.gov/mayors-office/news/2026/04/bringing-universal-child-care-to-new-york-city--mayor-mamdani-de",
  },
  {
    id: "p2",
    title: "Mayor Mamdani Announces 2-K Will Be Full Day and Full Year",
    source: "NYC Mayor's Office",
    date: "April 2026",
    description: "The Mayor announces that the 2-K program will offer full-day and full-year child care for two-year-olds across the city.",
    url: "https://www.nyc.gov/mayors-office/news/2026/04/transcript--mayor-mamdani-announces-2-k-will-be-full-day-and-ful",
  },
  {
    id: "p3",
    title: "Mayor Mamdani Appoints Rebecca Jones Gaston as Commissioner of the Administration of Children's Services",
    source: "NYC Mayor's Office",
    date: "April 2026",
    description: "Mayor Mamdani appoints Rebecca Jones Gaston to lead the Administration of Children's Services.",
    url: "https://www.nyc.gov/mayors-office/news/2026/04/mayor-mamdani-appoints-rebecca-jones-gaston-as-commissioner-of-t",
  },
  {
    id: "p4",
    title: "Mayor Mamdani, Cardi B Announce 2-K Applications Open June 2; Launch Citywide Jingle Competition",
    source: "NYC Mayor's Office",
    date: "April 2026",
    description: "The Mayor and Cardi B announce that applications for the 2-K program open June 2 and launch a citywide jingle competition.",
    url: "https://www.nyc.gov/mayors-office/news/2026/04/mayor-mamdani--cardi-b-announce-2-k-applications-open-june-2--la.html",
  },
  {
    id: "p5",
    title: "Mayor Mamdani Launches First-of-Its-Kind Child Care Website and Interactive Map",
    source: "NYC Mayor's Office",
    date: "April 2026",
    description: "A new website and interactive map launch to help families find child care options across New York City.",
    url: "https://www.nyc.gov/mayors-office/news/2026/04/mayor-mamdani-launches-first-of-its-kind-child-care-website-and-.html",
  },
  {
    id: "p6",
    title: "Mayor Mamdani Launches Universal Child Care Parent Survey",
    source: "NYC Mayor's Office",
    date: "March 2026",
    description: "The Mayor launches a citywide survey to hear from parents about their child care needs as part of the universal child care initiative.",
    url: "https://www.nyc.gov/mayors-office/news/2026/03/mayor-mamdani-launches-universal-child-care-parent-survey.html",
  },
  {
    id: "p7",
    title: "Mayor Mamdani Advances New York City's First Free Child Care Program Pilot for Municipal Workers",
    source: "NYC Mayor's Office",
    date: "March 2026",
    description: "The city advances a pilot program offering free child care to municipal workers as a step toward universal access.",
    url: "https://www.nyc.gov/mayors-office/news/2026/03/mayor-mamdani-advances-new-york-city-s-first-free-child-care-pro.html",
  },
  {
    id: "p8",
    title: "Mayor Mamdani Announces Major 3-K Expansion, Adding More Than 1,000 New Seats",
    source: "NYC Mayor's Office",
    date: "March 2026",
    description: "A major expansion of the 3-K program adds more than 1,000 new seats for three-year-olds across the city.",
    url: "https://www.nyc.gov/mayors-office/news/2026/03/mayor-mamdani-announces-major-3-k-expansion--adding-more-than-1-.html",
  },
  {
    id: "p9",
    title: "Mayor Mamdani and Governor Hochul Announce First Four Communities to Receive Free 2-K Seats",
    source: "NYC Mayor's Office",
    date: "March 2026",
    description: "The Mayor and Governor announce the first four communities selected to receive free 2-K seats as part of the universal child care rollout.",
    url: "https://www.nyc.gov/mayors-office/news/2026/03/mayor-mamdani-and-governor-hochul-announce-first-four-communitie.html",
  },
  {
    id: "p10",
    title: "Mayor Mamdani Announces Opening of Upper East Side Early Childhood Education Center This Fall",
    source: "NYC Mayor's Office",
    date: "February 2026",
    description: "A new early childhood education center will open on the Upper East Side to meet critical demand in the district.",
    url: "https://www.nyc.gov/mayors-office/news/2026/02/mayor-mamdani-announces-opening-of-upper-east-side-early-childho.html",
  },
  {
    id: "p11",
    title: "Mayor Mamdani Launches 2-K and 3-K Request for Information — First Step Towards Universal Child Care",
    source: "NYC Mayor's Office",
    date: "February 2026",
    description: "The city issues a request for information from child care providers as the first step toward building universal child care.",
    url: "https://www.nyc.gov/mayors-office/news/2026/02/mayor-mamdani-launches-2-k-and-3-k-request-for-information---fir.html",
  },
  {
    id: "p12",
    title: "Mayor Mamdani Announces More Than 50,000 3-K and Pre-K Applications Submitted",
    source: "NYC Mayor's Office",
    date: "January 2026",
    description: "More than 50,000 families submit applications for the city's 3-K and Pre-K programs.",
    url: "https://www.nyc.gov/mayors-office/news/2026/01/mayor-mamdani-announces-more-than-50-000-3-k-and-pre-k-applicati.html",
  },
  {
    id: "p13",
    title: "Mamdani Administration Celebrates Launch of 3-K & Pre-K Applications",
    source: "NYC Mayor's Office",
    date: "January 2026",
    description: "The administration celebrates the opening of 3-K and Pre-K applications for the new school year.",
    url: "https://www.nyc.gov/mayors-office/news/2026/01/mamdani-administration-celebrates-launch-of-3-k---pre-k-applicat.html",
  },
  {
    id: "p14",
    title: "Mayor Mamdani & Governor Hochul to Launch Free Child Care for Two-Year-Olds in NYC",
    source: "NYC Mayor's Office",
    date: "January 2026",
    description: "The Mayor and Governor announce the launch of free child care for two-year-olds in New York City, with state investments to deliver universal child care for children under five.",
    url: "https://www.nyc.gov/mayors-office/news/2026/01/mayor-mamdani---governor-hochul-to-launch-free-child-care-for-tw.html",
  },
  {
    id: "p15",
    title: "Governor Hochul Announces Child Care Task Force",
    source: "Office of the Governor",
    date: "2026",
    description: "The Governor's office announces a new task force to study the feasibility of universal child care in New York State.",
  },
  {
    id: "p16",
    title: "NYC Council Passes Resolution Supporting Universal Child Care",
    source: "NYC Council",
    date: "2025",
    description: "The New York City Council passes a resolution calling on the state to fund universal child care for all families.",
  },
];

// Upcoming events move to Past events by themselves the day after their date (see EventsSection).
export const eventItems: EventItem[] = [
  {
    id: "e-2027-02-02",
    status: "upcoming",
    title: "Child Care Advocacy Day in Albany",
    date: "February 2, 2027",
    location: "Albany, New York",
    description:
      "Join our partners at the Empire State Campaign for Child Care for their annual Advocacy Day. Rally and meet with legislators to demand universal child care and a real raise for the workforce.",
    link: "https://airtable.com/appFu33aj8yrQpksV/pagE0nPai6z8xhMpE/form",
    linkLabel: "Register",
    openLinkInNewTab: true,
  },
  {
    id: "e-2026-10-29",
    status: "upcoming",
    title: "Testify at City Council: Late payments hearing",
    date: "October 29, 2026",
    time: "1:00 PM",
    location: "250 Broadway, 8th Floor, Hearing Room 1, Manhattan (or on Zoom)",
    description:
      "The City Council is holding a hearing on the business of child care. Sign up to testify about late payments, payment reversals and broken payment systems.",
    link: "/campaign/testify/",
    linkLabel: "Sign up to testify",
    fullPageLink: true,
    hideAfterDate: true,
  },
  {
    id: "e-2026-12-02",
    status: "past",
    title: "Happy Birthday, Shirley Chisholm!",
    date: "December 2, 2026",
    location: "Albany, Buffalo & New York City",
    description:
      "Providers, parents and kids launched the campaign to Pay Our Providers on Shirley Chisholm's 102nd birthday, and announced the Shirley Chisholm Early Childhood Educator Pay Equity Act with elected champions.",
    link: "/releases/pay-our-providers-launch/",
    linkLabel: "Press release and photos",
  },
  {
    id: "e-2026-10-20",
    status: "past",
    title: "The Labor Path to Universal Child Care",
    date: "October 20, 2026",
    time: "8:30 AM – 4:30 PM",
    location: "UFT, 52 Broadway, 19th Floor, New York City",
    description:
      "POP sponsored this day-long convening of New York's labor movement on universal child care, with the NYC Central Labor Council, the Consortium for Worker Education, the New York Union Child Care Coalition, the UFT and the Worker Institute at ILR-Cornell.",
    media: [
      {
        type: "photo",
        src: laborPathPhoto,
        caption: "The Labor Path to Universal Child Care, October 20, 2026",
      },
    ],
    link: "/docs/labor-path-to-universal-child-care-program.pdf",
    linkLabel: "See the program",
    openLinkInNewTab: true,
  },
  {
    id: "e-2026-10-05",
    status: "past",
    title: "10,000 NYC Children Off the Child Care Waitlist",
    date: "October 5, 2026",
    location: "New York City",
    description:
      "POP providers and Las Doñas joined Mayor Mamdani as he announced free child care for more than 10,000 low-income children waiting for child care assistance, a win providers organized for.",
    media: [
      {
        type: "video",
        src: "https://www.youtube.com/embed/Rwm2MmrMomE",
        poster: mayorPresser01,
        caption: "10,000 NYC families off the child care waitlist",
      },
      { type: "photo", src: mayorPresser01, caption: "Providers stand with Mayor Mamdani at the announcement" },
      { type: "photo", src: mayorPresser02, caption: "Providers and elected officials at the podium" },
      { type: "photo", src: mayorPresser03, caption: "Providers react as the Mayor speaks" },
      { type: "photo", src: mayorPresser04, caption: "Las Doñas in the crowd" },
      { type: "photo", src: mayorPresser05, caption: "Providers Organized for Power banner" },
      { type: "photo", src: mayorPresser06, caption: "POP and Las Doñas banners" },
      { type: "photo", src: mayorPresser07, caption: "Providers gather with their banners" },
      { type: "photo", src: mayorPresser08, caption: "POP members celebrate the win" },
      { type: "photo", src: mayorPresser09, caption: "Providers after the announcement" },
      { type: "photo", src: mayorPresser10, caption: "The Mayor greets a provider" },
    ],
  },
  {
    id: "e-2026-09-28",
    status: "past",
    title: "New York State Child Care Alignment Table",
    date: "September 28, 2026",
    location: "UFT, 52 Broadway, New York City",
    description:
      "About 200 providers, parents, union members and advocates came together to align on pay justice and a statewide wage scale for child care. In a public lightning round, Sen. Brisport, Assembly Members Hevesi, Cruz, Moreno, Kelles and Clark, and Council Member Gutiérrez committed to the four policy pillars.",
    media: [
      {
        type: "video",
        src: "https://www.youtube.com/embed/JRwu67HLrhY",
        poster: nycatPhoto01,
        caption: "New York State Child Care Alignment Table",
      },
      { type: "photo", src: nycatPhoto01, caption: "Organizers and elected officials at the Alignment Table" },
      { type: "photo", src: nycatPhoto02, caption: "Opening the convening" },
      { type: "photo", src: nycatPhoto03, caption: "Speakers at the head table" },
      { type: "photo", src: nycatPhoto04, caption: "Providers at their table" },
      { type: "photo", src: nycatPhoto05, caption: "Las Doñas providers at the convening" },
      { type: "photo", src: nycatPhoto06, caption: "The lightning round with elected officials" },
      { type: "photo", src: nycatPhoto07, caption: "A provider speaks to the room" },
      { type: "photo", src: nycatPhoto08, caption: "Providers and organizers together" },
      { type: "photo", src: nycatPhoto09, caption: "Mapping providers across the state" },
      { type: "photo", src: nycatPhoto10, caption: "The full room at work" },
      { type: "photo", src: nycatPhoto11, caption: "Providers in discussion" },
      { type: "photo", src: nycatPhoto12, caption: "Table conversations on the wage scale" },
    ],
  },
  {
    id: "u5",
    status: "past",
    title: "National Child Care Convention 2026",
    date: "July 31, 2026",
    location: "Chicago, Illinois",
    description: "",
    media: [
      { type: "video", src: "https://www.youtube.com/embed/Ip3K1A-OMjo", poster: conventionPoster2, caption: "National Child Care Convention", vertical: true },
      { type: "video", src: "https://www.youtube.com/embed/dtkCC9FBK0c", poster: conventionPoster1, caption: "National Child Care Convention", vertical: true },
      { type: "photo", src: conv1, caption: "Providers pack the hall at the Community Change Action convention", vertical: true },
      { type: "photo", src: conv2, caption: "Providers take the stage at the National Childcare Convention", vertical: true },
      { type: "photo", src: conv3, caption: "Providers on their feet during the program", vertical: true },
      { type: "photo", src: conv4, caption: "Breakout conversations between providers", vertical: true },
      { type: "photo", src: conv5, caption: "Bishop Dwayne Royster delivers the Faith in Action address", vertical: true },
      { type: "photo", src: conv6, caption: "Small-group discussions between sessions", vertical: true },
      { type: "photo", src: conv7, caption: "Providers gather in conversation circles", vertical: true },
      { type: "photo", src: conv8, caption: "Working sessions and workshops", vertical: true },
      { type: "photo", src: conv9, caption: "Providers strategize together at the tables", vertical: true },
      { type: "photo", src: conv10, caption: "Speakers and families take the main stage", vertical: true },
      { type: "photo", src: conv11, caption: "Chicago Mayor Brandon Johnson addresses the convention", vertical: true },
    ],
  },
  {
    id: "u4",
    status: "past",
    title: "Child Care Providers Meet with Mayor Mamdani",
    date: "June 24, 2026",
    location: "The Bronx, New York",
    description: "",
    media: [
      { type: "video", src: "https://www.youtube.com/embed/HJacYlo8eKU", poster: mamdaniPoster1, caption: "Providers Meet with Mayor Mamdani", vertical: true },
      { type: "video", src: "https://www.youtube.com/embed/rF7jlst-H7c", poster: mamdaniPoster2, caption: "Mayor Mamdani listens to the struggles of Providers", vertical: true },
      { type: "photo", src: mam1, caption: "Xiomara's Group Family Day Care — Paulding Ave" },
      { type: "photo", src: mam2, caption: "Xiomara's Group Family Day Care, serving children 6 weeks to 12 years old" },
      { type: "photo", src: mam4, caption: "Mayor Mamdani is welcomed into the family child care program" },
      { type: "photo", src: mam5, caption: "The Mayor tours the daycare with providers" },
      { type: "photo", src: mam3, caption: "Providers Organized for Power gather for the conversation" },
      { type: "photo", src: mam6, caption: "A provider addresses the circle as the Mayor listens" },
      { type: "photo", src: mam7, caption: "ECE On The Move — by providers, for providers" },
      { type: "photo", src: mam8, caption: "Mayor Mamdani listens closely to providers' testimony" },
      { type: "photo", src: mam9, caption: "The Mayor responds to providers in the circle" },
      { type: "photo", src: mam10, caption: "Mayor Mamdani speaks with providers" },
      { type: "photo", src: mam11, caption: "Providers and the Mayor gather for a group photo" },
      { type: "photo", src: mam12, caption: "Sharing a laugh after the conversation" },
      { type: "photo", src: mam13, caption: "Selfies with the Mayor" },
      { type: "photo", src: mam14, caption: "Family photos in the daycare" },
    ],
  },
  {
    id: "u3",
    status: "past",
    title: "Child Care Listening Tour with the Mayors Office",
    date: "June 18, 2026",
    location: "Washington Heights, New York",
    description: "",
    media: [
      { type: "photo", src: wht1, caption: "New York Public Library — Washington Heights" },
      { type: "photo", src: wht2, caption: "Arriving at the Washington Heights library" },
      { type: "photo", src: wht3, caption: "The Mayor's Office and providers share stories in the children's section" },
      { type: "photo", src: wht4, caption: "A provider raises his hand during the listening session" },
      { type: "photo", src: wht5, caption: "Leading the discussion with providers and parents" },
      { type: "photo", src: wht7, caption: "Providers and parents gather in the library" },
      { type: "photo", src: wht8, caption: "The Mayor's Office responds to providers' questions" },
      { type: "photo", src: wht10, caption: "A parent shares her experience with the panel" },
      { type: "photo", src: wht11, caption: "Providers raise their hands to speak" },
    ],
  },
  {
    id: "u2",
    status: "past",
    title: "Child Care Listening Tour with the Mayors Office",
    date: "June 6, 2026",
    location: "Ozone Park, New York",
    description: "",
    media: [
      { type: "photo", src: tour1, caption: "Here We Grow Group Family Daycare — South Ozone Park" },
      { type: "photo", src: tour8, caption: "A provider addresses the room during the listening session" },
      { type: "photo", src: tour3, caption: "A provider shares her experience with the Mayor's Office" },
      { type: "photo", src: tour4, caption: "The Mayor's Office listens to providers' stories" },
      { type: "photo", src: tour7, caption: "A young parent speaks during the listening session" },
      { type: "photo", src: tour2, caption: "A parent shares her family's child care story" },
      { type: "photo", src: tour9, caption: "Touring the daycare's classrooms and artwork" },
      { type: "photo", src: tour10, caption: "Providers walk the Mayor's Office through the program" },
      { type: "photo", src: tour11, caption: "The tour makes its way through the daycare" },
      { type: "photo", src: tour12, caption: "Smiles in the classroom during the visit" },
      { type: "photo", src: tour13, caption: "The Mayor's Office speaks with providers in the classroom" },
      { type: "photo", src: tour14, caption: "Providers and the Mayor's Office in conversation" },
      { type: "photo", src: tour15, caption: "Listening and learning during the session" },
      { type: "photo", src: tour5, caption: "The Mayor's Office responds to providers" },
      { type: "photo", src: tour6, caption: "A provider listens during the discussion" },
      { type: "photo", src: tour16, caption: "A parent makes his point during the session" },
      { type: "photo", src: tour17, caption: "Providers gather around the table" },
      { type: "photo", src: tour18, caption: "Taking notes as providers speak" },
      { type: "photo", src: tour19, caption: "The Mayor's Office takes in providers' testimony" },
      { type: "photo", src: tour20, caption: "The full room — providers, parents, and the Mayor's Office" },
    ],
  },
  {
    id: "u1",
    status: "past",
    title: "Child Care Press Conference",
    date: "Tuesday, June 30, 2026",
    location: "City Hall Gates (Bway & Murray)",
    description:
      "Child Care Champions advocated for POP's FY27 budget priorities — the last opportunity to speak with Councilmembers before the budget was final.",
  },
  {
    id: "e0",
    status: "past",
    title: "Imagine A Day Without Child Care",
    date: "May 11, 2026",
    location: "City Hall Park, NYC",
    description:
      "Providers, parents, and allies rallied at City Hall Park to close out the 10-day 'Imagine A Day Without Child Care' campaign — demanding NY elected officials end waitlists for child care assistance and pass a wage subsidy fund for providers.",
    media: [
      { type: "video", src: "https://www.youtube.com/embed/SuZ1wJBX5e4", poster: imagineVideoPoster, caption: "Imagine A Day Without Child Care — campaign video" },
      { type: "photo", src: imagine1, caption: "Fund Child Care! Tax The Rich. Fund Child Care Educators." },
      { type: "photo", src: imagine6, caption: "Provider speaks into the megaphone at City Hall Park" },
      { type: "photo", src: imagine16, caption: "Providers Organized for Power — banner at City Hall Park" },
      { type: "photo", src: imagine5, caption: "Las Doñas, Dignity Respect Pay Equity — providers rally" },
      { type: "photo", src: imagine9, caption: "Providers and Parents for Universal Childcare — Moms Rising for Child Care" },
      { type: "photo", src: imagine4, caption: "Speakers address the rally at City Hall Park fountain" },
      { type: "photo", src: imagine19, caption: "Education is the most powerful weapon — speaker with megaphone" },
      { type: "photo", src: imagine8, caption: "Dignity, Respect, Pay Equity for Providers" },
      { type: "photo", src: imagine11, caption: "Speaker rallies the crowd with a megaphone" },
      { type: "photo", src: imagine20, caption: "Speaker addresses families and providers" },
      { type: "photo", src: imagine10, caption: "Dignity, Respect, Pay — speaker at the rally" },
      { type: "photo", src: imagine18, caption: "Las Doñas chant for universal child care" },
      { type: "photo", src: imagine17, caption: "Speaker leads the rally outside City Hall" },
      { type: "photo", src: imagine12, caption: "NYS Universal Child Care Now — speaker with letter in hand" },
      { type: "photo", src: imagine14, caption: "Speaker addresses the crowd with a megaphone" },
      { type: "photo", src: imagine13, caption: "Behind every working parent is a struggling provider" },
      { type: "photo", src: imagine7, caption: "Provider holds her child at the rally" },
      { type: "photo", src: imagine15, caption: "New York Communities for Change — speaker addresses the rally" },
      { type: "photo", src: imagine2, caption: "Provider signs in at the rally" },
      { type: "photo", src: imagine3, caption: "ECE On The Move — Fund Childcare for Children, Families, and Providers" },
    ],
  },
  {
    id: "e1",
    status: "past",
    title: "POP Rally at Carl Heastie's Office",
    date: "2026",
    location: "Bronx, NY",
    description: "Providers and families rallied outside Assembly Speaker Carl Heastie's office demanding he champion a $500 Million Work Force Retention Fund in the New York State Budget.",
    media: [
      { type: "video", src: "https://www.youtube.com/embed/PqtTZ_9x2_k", caption: "Rally highlights at Heastie's office" },
      { type: "video", src: "https://www.youtube.com/embed/IVCtjM9mnrM", caption: "Providers speak at Heastie rally" },
      { type: "photo", src: heastie1, caption: "Providers Organized for Power — group photo outside Heastie's office" },
      { type: "photo", src: heastie2, caption: "Rally outside Assemblyman Carl E. Heastie's office" },
      { type: "photo", src: heastie3, caption: "Gold $500M balloons at the rally" },
      { type: "photo", src: heastie4, caption: "Baby sleeps while providers fight for child care" },
      { type: "photo", src: heastie5, caption: "Speaker Heastie — providers demand action" },
      { type: "photo", src: heastie6, caption: "Tax the Rich — provider speaks out" },
      { type: "photo", src: heastie7, caption: "Dignity, Respect — Put More on Our Check" },
      { type: "photo", src: heastie8, caption: "Provider speaks with a megaphone at the rally" },
      { type: "photo", src: heastie9, caption: "New York Communities for Change organizer speaks" },
      { type: "photo", src: heastie10, caption: "Provider testifies with microphone in hand" },
      { type: "photo", src: heastie11, caption: "Organizer rallies the crowd at Heastie's office" },
      { type: "photo", src: heastie12, caption: "Young girl leads a chant at the rally" },
      { type: "photo", src: heastie13, caption: "Children and families demand fair pay for child care" },
      { type: "photo", src: heastie14, caption: "The crowd gathers along the block at Heastie's office" },
      { type: "photo", src: heastie15, caption: "Speaker Heastie, We Are Counting on You" },
      { type: "photo", src: heastie16, caption: "Providers chanting together at the rally" },
      { type: "photo", src: heastie17, caption: "Fund Child Care Now — children hold signs" },
    ],
  },
  {
    id: "e2",
    status: "past",
    title: "POP Rally at Governor Hochul's Office",
    date: "2026",
    location: "Manhattan, NY",
    description: "Coalition members gathered outside the Governor's Manhattan office calling for thriving wages for child care providers and universal access for families.",
    media: [
      { type: "video", src: "https://www.youtube.com/embed/Hr3aS__txiE", caption: "POP Rally at Governor Hochul's Office" },
      { type: "video", src: "https://www.youtube.com/embed/nNIAY1Lq7is", caption: "Rally highlights — Governor Hochul's Office" },
      { type: "photo", src: hochul1, caption: "Las Doñas rally outside Governor's office" },
      { type: "photo", src: hochul2, caption: "Raise Taxes on the Rich — Caregivers Make Other Jobs Possible" },
      { type: "photo", src: hochul3, caption: "Provider speaks at the rally" },
      { type: "photo", src: hochul4, caption: "Provider addresses the crowd" },
      { type: "photo", src: hochul5, caption: "New York Communities for Change — Fund Child Care, Fund Our Future" },
      { type: "photo", src: hochul6, caption: "Que Los Ricos Paguen Para Financiar El Cuidado Infantil" },
      { type: "photo", src: hochul7, caption: "Children draw with chalk at the rally" },
      { type: "photo", src: hochul8, caption: "Pay My Teachers — young supporter" },
      { type: "photo", src: hochul9, caption: "Young girl speaks into the microphone" },
      { type: "photo", src: hochul10, caption: "Make the Road New York — For All" },
    ],
  },
  {
    id: "e3",
    status: "past",
    title: "Tax The Rich Rally & March",
    date: "2026",
    location: "Albany, NY",
    description: "Hundreds of providers, parents, and allies marched through Albany, New York demanding progressive revenue to fund universal child care in New York.",
    media: [
      { type: "video", src: "https://www.youtube.com/embed/2XLupmyJZEg", caption: "Tax The Rich Rally & March highlights" },
      { type: "photo", src: taxRich1, caption: "Packed arena at the Tax The Rich rally" },
      { type: "photo", src: taxRich2, caption: "New York Communities for Change supporter" },
      { type: "photo", src: taxRich3, caption: "Education Warriors speak at the podium" },
      { type: "photo", src: taxRich4, caption: "Tax The Rich — For a New York We Can Afford march" },
      { type: "photo", src: taxRich5, caption: "Provider in Tax the Rich beanie" },
      { type: "photo", src: taxRich6, caption: "Las Doñas march through Albany" },
      { type: "photo", src: taxRich7, caption: "Child Care! Healthcare! Tax the Rich!" },
      { type: "photo", src: taxRich8, caption: "Hochul: Protect NY Families — Tax The Rich" },
      { type: "photo", src: taxRich9, caption: "New York Communities for Change banner" },
      { type: "photo", src: taxRich10, caption: "Coalition on stage with Tax the Rich signs" },
      { type: "photo", src: taxRich11, caption: "Tax The Rich — Stand Up to Trump march" },
    ],
  },
  {
    id: "e4",
    status: "past",
    title: "2026 Child Care Advocacy Day",
    date: "2026",
    location: "State Capitol, Albany, NY",
    description: "POP coalition members met with legislators across party lines to deliver testimony on the child care crisis and advocate for budget inclusion.",
    media: [
      { type: "video", src: "https://www.youtube.com/embed/Ltx8TFdEx5g", caption: "2026 Child Care Advocacy Day highlights" },
      { type: "photo", src: advocacy1, caption: "Bronx providers pose at the I Love NY sign in Albany" },
      { type: "photo", src: advocacy2, caption: "Coalition members meet with legislators" },
      { type: "photo", src: advocacy3, caption: "Building universal child care, together" },
      { type: "photo", src: advocacy4, caption: "Providers deliver testimony to legislators" },
      { type: "photo", src: advocacy5, caption: "New York Communities for Change advocates speak up" },
      { type: "photo", src: advocacy6, caption: "We imagine a world where child care is..." },
      { type: "photo", src: advocacy7, caption: "Fund Universal Child Care — rally at the Capitol" },
      { type: "photo", src: advocacy8, caption: "Cuidado Infantil Universal Ahora — speaker at the rally" },
    ],
  },
];

type TabType = "news" | "press" | "events";

export function NewsSection({ items }: { items: NewsItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item) => (
        <article
          key={item.id}
          className="group border border-border bg-card flex flex-col overflow-hidden hover:border-foreground/20 transition-all duration-200 hover:scale-[1.02]"
          data-testid={`news-card-${item.id}`}
        >
          {item.thumbnail ? (
            item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block aspect-video overflow-hidden bg-muted"
                data-testid={`link-news-image-${item.id}`}
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  style={{ objectPosition: item.thumbnailPosition ?? "center" }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.currentTarget.parentElement as HTMLElement).style.display = "none";
                  }}
                />
              </a>
            ) : (
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  style={{ objectPosition: item.thumbnailPosition ?? "center" }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.currentTarget.parentElement as HTMLElement).style.display = "none";
                  }}
                />
              </div>
            )
          ) : (
            <div className="aspect-video bg-gradient-to-br from-primary/20 via-primary/10 to-foreground/10 flex items-center justify-center">
              <span className="font-display text-foreground/50 text-sm sm:text-base tracking-wider text-center px-4">
                {item.source}
              </span>
            </div>
          )}
          <div className="p-6 flex flex-col gap-3 flex-1">
          <div className="flex items-center gap-2">
            <Newspaper className="w-4 h-4 text-foreground/40" />
            <span className="text-[10px] sm:text-xs font-display uppercase tracking-wider text-foreground/40">
              In The News
            </span>
            <span className="text-foreground/20 text-xs">|</span>
            <span className="text-xs text-foreground/40">{item.date}</span>
          </div>
          {item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" data-testid={`link-news-title-${item.id}`}>
              <h3 className="font-display text-lg sm:text-xl text-foreground leading-snug group-hover:text-primary transition-colors">{item.title}</h3>
            </a>
          ) : (
            <h3 className="font-display text-lg sm:text-xl text-foreground leading-snug group-hover:text-primary transition-colors">{item.title}</h3>
          )}
          <p className="text-foreground/60 text-sm leading-relaxed flex-1">{item.description}</p>
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-foreground/40">{item.source}</span>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-foreground/50 hover:text-foreground transition-colors"
                data-testid={`link-news-${item.id}`}
              >
                Read more <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
          </div>
        </article>
      ))}
      {items.length === 0 && (
        <p className="text-foreground/40 text-center py-16 font-display col-span-2" data-testid="text-news-empty">
          No articles yet.
        </p>
      )}
    </div>
  );
}

export function PressSection({ items }: { items: PressItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item) => (
        <article
          key={item.id}
          className="group border border-border bg-card p-6 flex flex-col gap-3 hover:border-foreground/20 transition-all duration-200 hover:scale-[1.02]"
          data-testid={`press-card-${item.id}`}
        >
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-foreground/40" />
            <span className="text-[10px] sm:text-xs font-display uppercase tracking-wider text-foreground/40">
              Press Release
            </span>
            <span className="text-foreground/20 text-xs">|</span>
            <span className="text-xs text-foreground/40">{item.date}</span>
          </div>
          {item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" data-testid={`link-press-title-${item.id}`}>
              <h3 className="font-display text-lg sm:text-xl text-foreground leading-snug group-hover:text-primary transition-colors">{item.title}</h3>
            </a>
          ) : (
            <h3 className="font-display text-lg sm:text-xl text-foreground leading-snug group-hover:text-primary transition-colors">{item.title}</h3>
          )}
          <p className="text-foreground/60 text-sm leading-relaxed flex-1">{item.description}</p>
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-foreground/40">{item.source}</span>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-foreground/50 hover:text-foreground transition-colors"
                data-testid={`link-press-${item.id}`}
              >
                Read more <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </article>
      ))}
      {items.length === 0 && (
        <p className="text-foreground/40 text-center py-16 font-display col-span-2" data-testid="text-press-empty">
          No press releases yet.
        </p>
      )}
    </div>
  );
}

function MediaGallery({ media, eventId }: { media: EventMedia[]; eventId: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const current = media[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % media.length);
  }, [media.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + media.length) % media.length);
  }, [media.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxOpen, goNext, goPrev]);

  return (
    <div>
      <div
        className="relative aspect-video bg-black/5 overflow-hidden cursor-pointer group"
        onClick={() => setLightboxOpen(true)}
        data-testid={`gallery-main-${eventId}`}
      >
        {current.type === "photo" ? (
          <img src={current.src} alt={current.caption || ""} className={`w-full h-full ${current.vertical ? "object-contain" : "object-cover"}`} loading="lazy" decoding="async" />
        ) : (
          <div className="relative w-full h-full flex items-center justify-center bg-black">
            {(current.poster || current.src.includes("youtube.com/embed/")) && (
              <img
                src={current.poster ?? `https://img.youtube.com/vi/${current.src.split("/embed/")[1].split("?")[0]}/maxresdefault.jpg`}
                alt={current.caption || ""}
                className={`absolute inset-0 w-full h-full ${current.vertical ? "object-contain" : "object-cover"} opacity-80`}
                loading="lazy"
                decoding="async"
              />
            )}
            <Play className="relative w-14 h-14 text-white drop-shadow-lg" />
          </div>
        )}

        {media.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              data-testid={`gallery-prev-${eventId}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              data-testid={`gallery-next-${eventId}`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs font-display px-2 py-1 rounded">
          {activeIndex + 1} / {media.length}
        </div>
      </div>

      {current.caption && (
        <p className="text-foreground/50 text-xs sm:text-sm mt-2 text-center">{current.caption}</p>
      )}

      {media.length > 1 && (
        <div className="flex gap-1.5 mt-3 overflow-x-auto pb-1">
          {media.map((m, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 overflow-hidden border-2 transition-all ${
                i === activeIndex ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
              }`}
              data-testid={`gallery-thumb-${eventId}-${i}`}
            >
              {m.type === "photo" ? (
                <img src={m.src} alt={m.caption || ""} className="w-full h-full object-cover" loading="lazy" decoding="async" />
              ) : (
                <div className="relative w-full h-full bg-foreground/5 flex items-center justify-center">
                  {(m.poster || m.src.includes("youtube.com/embed/")) && (
                    <img
                      src={m.poster ?? `https://img.youtube.com/vi/${m.src.split("/embed/")[1].split("?")[0]}/maxresdefault.jpg`}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <Play className="relative w-4 h-4 text-white drop-shadow-lg" />
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm" onClick={() => setLightboxOpen(false)}>
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-white/70 hover:text-white z-50"
            data-testid={`gallery-close-${eventId}`}
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-4xl mx-4" onClick={(e) => e.stopPropagation()}>
            {current.type === "photo" ? (
              <img src={current.src} alt={current.caption || ""} className="w-full h-auto max-h-[80vh] object-contain mx-auto" />
            ) : (
              <div className={current.vertical ? "w-[min(360px,80vw)] aspect-[9/16] max-h-[80vh] mx-auto" : "aspect-video"}>
                <iframe src={current.src} className="w-full h-full" allowFullScreen />
              </div>
            )}

            {current.caption && (
              <p className="text-white/70 text-sm mt-3 text-center">{current.caption}</p>
            )}

            <div className="text-white/50 text-xs font-display text-center mt-1">
              {activeIndex + 1} / {media.length}
            </div>

            {media.length > 1 && (
              <>
                <button
                  onClick={goPrev}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full sm:-translate-x-14 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white"
                  data-testid={`lightbox-prev-${eventId}`}
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                  onClick={goNext}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full sm:translate-x-14 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white"
                  data-testid={`lightbox-next-${eventId}`}
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function EventsSection({ items }: { items: EventItem[] }) {
  const dayOf = (e: EventItem) => new Date(e.date).setHours(23, 59, 59, 999);
  const isOver = (e: EventItem) => dayOf(e) < Date.now(); // false when the date can't be read
  const upcoming = items
    .filter((e) => e.status === "upcoming" && !isOver(e))
    .sort((x, y) => dayOf(x) - dayOf(y));
  // An upcoming event whose date has passed shows as a past event, without its register button.
  // With hideAfterDate it leaves the page instead.
  const justPassed: EventItem[] = items
    .filter((e) => e.status === "upcoming" && isOver(e) && !e.hideAfterDate)
    .map((e) => ({ ...e, link: undefined, linkLabel: undefined }));
  const past = [...justPassed, ...items.filter((e) => e.status === "past")];

  return (
    <div className="space-y-12">
      {upcoming.length > 0 && (
        <div>
          <h2 className="font-display text-xl sm:text-2xl text-foreground mb-6" data-testid="text-upcoming-heading">
            UPCOMING
          </h2>
          <div className="space-y-6">
            {upcoming.map((event) => (
              <div key={event.id} className="border border-border bg-card p-6 sm:p-8" data-testid={`event-card-${event.id}`}>
                <span className="font-display text-[10px] sm:text-xs uppercase tracking-widest bg-primary/10 text-primary px-2 py-1">
                  Upcoming
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-foreground mt-3 mb-3">{event.title}</h3>
                <p className="text-foreground/60 text-sm sm:text-base leading-relaxed mb-4">{event.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-foreground/50">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {event.date}</span>
                  {event.time && <span className="inline-flex items-center gap-1.5">{event.time}</span>}
                  {event.location && <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {event.location}</span>}
                </div>
                {event.link && (
                  event.openLinkInNewTab || event.fullPageLink ? (
                    <a
                      href={event.link}
                      target={event.openLinkInNewTab ? "_blank" : undefined}
                      rel={event.openLinkInNewTab ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 mt-5 font-display text-sm uppercase tracking-wider bg-primary text-primary-foreground px-6 py-3 hover:bg-primary/90 transition-colors"
                      data-testid={`link-event-${event.id}`}
                    >
                      {event.linkLabel ?? "RSVP"} <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={event.link}
                      className="inline-flex items-center gap-2 mt-5 font-display text-sm uppercase tracking-wider bg-primary text-primary-foreground px-6 py-3 hover:bg-primary/90 transition-colors"
                      data-testid={`link-event-${event.id}`}
                    >
                      {event.linkLabel ?? "RSVP"} <ArrowRight className="w-4 h-4" />
                    </Link>
                  )
                )}
                {event.media && event.media.length > 0 && (
                  <div className="mt-4">
                    <MediaGallery media={event.media} eventId={event.id} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {past.length > 0 && (
        <div>
          <h2 className="font-display text-xl sm:text-2xl text-foreground mb-6" data-testid="text-past-heading">
            PAST EVENTS
          </h2>
          <div className="space-y-6">
            {past.map((event) => (
              <div key={event.id} className="border border-border bg-card p-6 sm:p-8" data-testid={`event-card-${event.id}`}>
                <span className="font-display text-[10px] sm:text-xs uppercase tracking-widest text-foreground/30">
                  Past Event
                </span>
                <h3 className="font-display text-xl sm:text-2xl text-foreground mt-3 mb-3">{event.title}</h3>
                <p className="text-foreground/60 text-sm sm:text-base leading-relaxed mb-4">{event.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-foreground/50 mb-4">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {event.date}</span>
                  {event.location && <span className="inline-flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {event.location}</span>}
                </div>

                {event.link && (
                  <a
                    href={event.link}
                    target={event.openLinkInNewTab ? "_blank" : undefined}
                    rel={event.openLinkInNewTab ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 mb-4 font-display text-sm uppercase tracking-wider text-primary hover:text-foreground transition-colors"
                    data-testid={`link-event-${event.id}`}
                  >
                    {event.linkLabel ?? "Read more"} <ArrowRight className="w-4 h-4" />
                  </a>
                )}

                {/* An event with a link and no photos of its own shows just the link */}
                {event.media && event.media.length > 0 ? (
                  <MediaGallery media={event.media} eventId={event.id} />
                ) : event.link ? null : (
                  <div className="border border-dashed border-foreground/10 p-8 flex flex-col items-center justify-center gap-2 text-foreground/20">
                    <ImageIcon className="w-8 h-8" />
                    <span className="font-display text-xs uppercase tracking-wider">Photos & Videos Coming Soon</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {items.length === 0 && (
        <p className="text-foreground/40 text-center py-16 font-display" data-testid="text-events-empty">
          No events yet.
        </p>
      )}
    </div>
  );
}

export default function Media() {
  const [tab, setTab] = useState<TabType>("news");

  return (
    <div className="min-h-screen bg-background pt-32 pb-20">
      <div className="max-w-5xl mx-auto px-6 sm:px-12">
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4" data-testid="text-media-title">
          NEWS & EVENTS
        </h1>
        <p className="text-foreground/60 text-base sm:text-lg mb-10 max-w-2xl">
          Stay informed on the fight for universal child care in New York.
        </p>

        <div className="flex gap-2 mb-10">
          {([
            { key: "news" as TabType, label: "In The News" },
            { key: "press" as TabType, label: "Press" },
            { key: "events" as TabType, label: "Events" },
          ]).map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`font-display text-xs sm:text-sm px-4 py-2 transition-colors ${
                tab === t.key
                  ? "bg-foreground text-background"
                  : "bg-foreground/5 text-foreground/60 hover:bg-foreground/10"
              }`}
              data-testid={`button-tab-${t.key}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "news" && <NewsSection items={newsItems} />}
        {tab === "press" && <PressSection items={pressItems} />}
        {tab === "events" && <EventsSection items={eventItems} />}
      </div>
    </div>
  );
}
