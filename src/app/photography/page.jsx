import React from "react";
import { Camera, Image as ImageIcon, GalleryHorizontalEnd, ImageOffIcon } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import PhotoGallery from "../components/PhotoGallery";

export const metadata = {
  title: "Photography",
  description:
    "Explore my photography portfolio featuring travel photos from Thailand, Cambodia, and local adventures in Cheboygan. Capturing moments from around the world.",
  keywords: [
    "Photography",
    "Travel Photography",
    "Photo Gallery",
    "Thailand Photography",
    "Cambodia Photography",
    "Cheboygan Photography",
    "Travel Photos",
    "Photo Portfolio",
    "Landscape Photography",
  ],
  openGraph: {
    title: "Photography Portfolio | Robert Foley",
    description:
      "Explore my photography portfolio featuring travel photos from Thailand, Cambodia, and local adventures in Cheboygan. Capturing moments from around the world.",
    url: "https://robertfoley.dev/photography",
    images: [
      {
        url: "/photos/1.jpg",
        width: 1200,
        height: 630,
        alt: "Robert Foley Photography Portfolio - Travel Photos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photography Portfolio | Robert Foley",
    description:
      "Explore my photography portfolio featuring travel photos from Thailand, Cambodia, and local adventures.",
    images: ["/photos/1.jpg"],
  },
  alternates: {
    canonical: "https://robertfoley.dev/photography",
  },
};

const photoHighlights = [
  {
    id: "cheboygan-1",
    src: "/photos/1.jpg",
    alt: "Bridge in Chilhowee, Tennessee",
    label: "Chilhowee, Tennessee",
    meta: "Bridge in Chilhowee, Tennessee",
  },
  {
    id: "cheboygan-2",
    src: "/photos/3.jpg",
    alt: "Birds Eye view of Cheboygan",
    label: "Cheboygan, Michigan",
    meta: "Birds Eye view of Cheboygan",
  },
  {
    id: "cheboygan-3",
    src: "/photos/6.jpg",
    alt: "A Few of my Passions",
    label: "Michigan",
    meta: "A few of my Passions",
  },
  {
    id: "cheboygan-4",
    src: "/photos/7.jpg",
    alt: "Birds Eye view of Cheboyganan",
    label: "Cheboygan, Michigan",
    meta: "Birds Eye view of Cheboygan",
  },
  {
    id: "thailand-1",
    src: "/photos/thailand/16.jpg",
    alt: "City Skyline in Bangkok, Thailand",
    label: "Bangkok, Thailand",
    meta: "City Skyline",
  },
  {
    id: "thailand-2",
    src: "/photos/thailand/21.jpg",
    alt: "Temple in Bangkok, Thailand",
    label: "Bangkok, Thailand",
    meta: "Temple in Bangkok, Thailand",
  },
  {
    id: "thailand-3",
    src: "/photos/thailand/24.jpg",
    alt: "Busy street in Thailand at night",
    label: "Ayutthaya, Thailand",
    meta: "Outdoor Museum in Ayutthaya, Thailand",
  },
  {
    id: "cambodia-1",
    src: "/photos/cambodia/8.jpg",
    alt: "Silhouette of Angkor Wat at sunrise",
    label: "Siem Reap, Cambodia",
    meta: "Tree roots and ancient stone gate at Angkor Wat",
  },
  {
    id: "cambodia-2",
    src: "/photos/cambodia/11.jpg",
    alt: "Stone statue of an elephant at Ta Prohm temple in Cambodia",
    label: "Siem Reap, Cambodia",
    meta: "Elephant Stone Statue at Ta Prohm temple in Cambodia",
  },
  {
    id: "cambodia-3",
    src: "/photos/cambodia/13.jpg",
    alt: "Temple gate surrounded by warm light",
    label: "Siem Reap, Cambodia",
    meta: "Angkor Wat temple gate in the morning",
  },
];

const Photography = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section - match homepage theme */}
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-6 sm:pt-10 pb-10">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-slate-900/90 to-black/95 px-6 py-8 sm:px-8 sm:py-10 shadow-[0_18px_80px_rgba(0,0,0,0.85)]">
          <div className="pointer-events-none absolute -inset-10 -z-10 bg-gradient-to-tr from-[#cfff04]/14 via-transparent to-[#00ff88]/12 blur-3xl" />
          <div className="flex flex-col items-center text-center gap-6">
            <div className="flex justify-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#cfff04] to-[#00ff88] text-black shadow-[0_0_32px_rgba(207,255,4,0.8)]">
                <Camera className="w-8 h-8" />
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#cfff04]">
                Photographs
              </p>
              <h1 className="text-balance text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
                Photography Portfolio
              </h1>
              <p className="max-w-2xl mx-auto text-sm sm:text-base text-base-content/80 leading-relaxed">
                Capturing moments from my travels and local adventures—from
                Cheboygan to Southeast Asia.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-base-content/70">
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 min-w-[150px] flex flex-col items-center gap-1">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-[#cfff04]" />
                  <span className="font-semibold">Collections</span>
                </div>
                <span className="text-lg font-semibold text-[#cfff04]">3</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-base-content/60">
                  Locations
                </span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 min-w-[150px] flex flex-col items-center gap-1">
                <div className="flex items-center gap-2">
                  <GalleryHorizontalEnd className="w-4 h-4 text-[#00ff88]" />
                  <span className="font-semibold">Photos</span>
                </div>
                <span className="text-lg font-semibold text-[#00ff88]">50+</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-base-content/60">
                  Captured
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <div className="container mx-auto px-4 py-16">
        <AnimatedSection>
          <PhotoGallery
            title="Through My Lens"
            description="A small selection of photos from home and abroad—moments that stuck with me long after I put the camera down."
            items={photoHighlights}
          />
        </AnimatedSection>
      </div>
    </div>
  );
};

export default Photography;
