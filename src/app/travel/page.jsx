import React from "react";
import Map from "./comp/map";
import { Globe, MapPin, Plane, Compass } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import PhotoGallery from "../components/PhotoGallery";

export const metadata = {
  title: "Travel",
  description:
    "Explore my travel adventures around the world. Interactive map showing 15+ countries visited across 4 continents, from France to Japan, Thailand to Cambodia.",
  keywords: [
    "Travel",
    "Travel Map",
    "World Travel",
    "Travel Adventures",
    "Countries Visited",
    "Travel Photography",
    "International Travel",
    "Travel Blog",
    "Travel Destinations",
  ],
  openGraph: {
    title: "Travel Adventures | Robert Foley",
    description:
      "Explore my travel adventures around the world. Interactive map showing 15+ countries visited across 4 continents, from France to Japan, Thailand to Cambodia.",
    url: "https://robertfoley.dev/travel",
    images: [
      {
        url: "/globe.svg",
        width: 1200,
        height: 630,
        alt: "Robert Foley Travel Map - World Travel Adventures",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel Adventures | Robert Foley",
    description:
      "Explore my travel adventures around the world with an interactive map showing 15+ countries visited.",
    images: ["/globe.svg"],
  },
  alternates: {
    canonical: "https://robertfoley.dev/travel",
  },
};

const travelPhotos = [
  {
    id: "thailand-temple",
    src: "/photos/thailand/16.jpg",
    alt: "Temple in Thailand at sunset",
    label: "Bangkok, Thailand",
    meta: "Temples & city light, 2023",
  },
  {
    id: "thailand-market",
    src: "/photos/thailand/18.jpg",
    alt: "Street market scene in Thailand",
    label: "Chiang Mai, Thailand",
    meta: "Night markets & food stalls",
  },
  {
    id: "thailand-beach",
    src: "/photos/thailand/21.jpg",
    alt: "Beach and longtail boats in Thailand",
    label: "Southern Thailand",
    meta: "Islands, boats, and long days in the sun",
  },
  {
    id: "cambodia-angkor",
    src: "/photos/cambodia/8.jpg",
    alt: "Angkor Wat temple in Cambodia",
    label: "Siem Reap, Cambodia",
    meta: "Morning light at Angkor Wat",
  },
  {
    id: "cambodia-stone",
    src: "/photos/cambodia/11.jpg",
    alt: "Detail of stone carvings in Cambodia",
    label: "Cambodia",
    meta: "Ancient stone, roots, and time",
  },
  {
    id: "cambodia-gate",
    src: "/photos/cambodia/13.jpg",
    alt: "Temple gate in Cambodia",
    label: "Cambodia",
    meta: "Warm light and quiet ruins",
  },
  {
    id: "cheboygan-shore",
    src: "/photos/1.jpg",
    alt: "Shoreline in Cheboygan, Michigan",
    label: "Cheboygan, Michigan",
    meta: "Home base on the water",
  },
  {
    id: "cheboygan-dock",
    src: "/photos/3.jpg",
    alt: "Dock and boats in Cheboygan",
    label: "Cheboygan, Michigan",
    meta: "Golden hour on the dock",
  },
  {
    id: "cheboygan-winter",
    src: "/photos/6.jpg",
    alt: "Snowy scene in Cheboygan, Michigan",
    label: "Cheboygan, Michigan",
    meta: "Northern Michigan in winter",
  },
  {
    id: "cheboygan-sunset",
    src: "/photos/7.jpg",
    alt: "Sunset over the water in Cheboygan",
    label: "Cheboygan, Michigan",
    meta: "Evening light on the lake",
  },
];

const Travel = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section - match homepage theme */}
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:pt-10 pb-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-slate-900/90 to-black/95 px-6 py-8 sm:px-8 sm:py-10 shadow-[0_18px_80px_rgba(0,0,0,0.85)]">
          <div className="pointer-events-none absolute -inset-10 -z-10 bg-gradient-to-tr from-[#cfff04]/14 via-transparent to-[#00ff88]/12 blur-3xl" />
          <div className="flex flex-col items-center text-center gap-6">
            <div className="flex justify-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#cfff04] to-[#00ff88] text-black shadow-[0_0_32px_rgba(207,255,4,0.8)]">
                <Globe className="w-8 h-8" />
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
                Travel
              </p>
              <h1 className="text-balance text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
                My Travel Adventures
              </h1>
              <p className="max-w-2xl mx-auto text-sm sm:text-base text-base-content/80 leading-relaxed">
                Exploring the world one country at a time. Here&apos;s where my
                journey has taken me so far.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-base-content/70">
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 min-w-[150px] flex flex-col items-center gap-1">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#cfff04]" />
                  <span className="font-semibold">Countries</span>
                </div>
                <span className="text-lg font-semibold text-[#cfff04]">15</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-base-content/60">
                  Visited
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 min-w-[150px] flex flex-col items-center gap-1">
                <div className="flex items-center gap-2">
                  <Plane className="w-4 h-4 text-[#00ff88]" />
                  <span className="font-semibold">Continents</span>
                </div>
                <span className="text-lg font-semibold text-[#00ff88]">4</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-base-content/60">
                  Explored
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Compass className="w-8 h-8 text-primary" />
            Interactive Travel Map
          </h2>
          <p className="text-lg opacity-70 max-w-2xl mx-auto">
            Hover over countries to see when I visited and explore my travel
            timeline.
          </p>
        </div>

        <div className="card">
          <div className="card-body">
            <Map />
          </div>
        </div>
      </div>

      {/* Top Places Gallery */}
      <div className="container mx-auto px-4 pb-16">
        <AnimatedSection>
          <PhotoGallery
            title="Places I&apos;ve Been"
            description="A handful of moments from trips that have shaped how I see the world—from Northern Michigan to Southeast Asia."
            items={travelPhotos}
          />
        </AnimatedSection>
      </div>

      {/* Travel Stats */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body text-center">
              <div className="text-primary mb-2">
                <Plane className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="card-title justify-center">Longest Trip</h3>
              <p className="text-2xl font-bold text-primary">France</p>
              <p className="text-sm opacity-70">8 months living abroad</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body text-center">
              <div className="text-secondary mb-2">
                <MapPin className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="card-title justify-center">Most Recent</h3>
              <p className="text-2xl font-bold text-secondary">
                Japan & Taiwan
              </p>
              <p className="text-sm opacity-70">May-June 2024</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl border border-base-300">
            <div className="card-body text-center">
              <div className="text-accent mb-2">
                <Globe className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="card-title justify-center">Favorite Region</h3>
              <p className="text-2xl font-bold text-accent">Southeast Asia</p>
              <p className="text-sm opacity-70">Thailand & Cambodia</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Travel;
