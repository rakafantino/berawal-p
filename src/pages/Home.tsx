import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { CommissionModal } from "../components/modals/CommissionModal";
import { ArtworkModal } from "../components/modals/ArtworkModal";
import { ArrowRight, Download } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const archiveItems = [
  {
    id: 1,
    title: "Ritual",
    type: "Album cover",
    image: "/images/archive_ritual.jpg",
    size: "large",
    description: "Black metal debut album artwork featuring occult symbolism and ceremonial magic.",
    year: "2024",
    client: "Nihil Eterna",
    medium: "Digital illustration",
  },
  {
    id: 2,
    title: "Severed",
    type: "Single artwork",
    image: "/images/archive_severed.jpg",
    size: "medium",
    description: "Deathcore single about breaking free from toxic cycles.",
    year: "2024",
    client: "Chains of Decay",
    medium: "Digital illustration",
  },
  {
    id: 3,
    title: "Relic",
    type: "Tour poster",
    image: "/images/archive_relic.jpg",
    size: "medium",
    description: "Doom metal European tour poster featuring corrupted sacred objects.",
    year: "2025",
    client: "Cathedral of Bones",
    medium: "Digital illustration, 3D render",
  },
  {
    id: 4,
    title: "Ash",
    type: "Merch system",
    image: "/images/archive_ash.jpg",
    size: "large",
    description: "Post-metal visual identity representing beauty in decay.",
    year: "2024",
    client: "Ashen Remains",
    medium: "Digital illustration, matte painting",
  },
  { id: 5, title: "Hymn", type: "Back print", image: "/images/archive_hymn.jpg", size: "small", description: "Blackened death metal typographic piece.", year: "2025", client: "Herald of Demons", medium: "Digital typography" },
  { id: 6, title: "Wound", type: "Vinyl layout", image: "/images/archive_wound.jpg", size: "medium", description: "Grindcore anatomical horror vinyl artwork.", year: "2024", client: "Surgical Steel", medium: "Digital illustration" },
  { id: 7, title: "Idol", type: "Patch design", image: "/images/archive_idol.jpg", size: "small", description: "Occult metal embroidered patch design.", year: "2025", client: "Void Worship", medium: "Vector illustration" },
  {
    id: 8,
    title: "Procession",
    type: "Poster triptych",
    image: "/images/archive_procession.jpg",
    size: "large",
    description: "Progressive metal concept tour triptych.",
    year: "2024",
    client: "Descent into Chaos",
    medium: "Digital illustration",
  },
];

export function Home() {
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<(typeof archiveItems)[0] | null>(null);
  const [artworkModalOpen, setArtworkModalOpen] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const showcase1Ref = useRef<HTMLDivElement>(null);
  const archiveRef = useRef<HTMLDivElement>(null);
  const showcase2Ref = useRef<HTMLDivElement>(null);
  const commissionRef = useRef<HTMLDivElement>(null);

  const openArtworkModal = (artwork: (typeof archiveItems)[0]) => {
    setSelectedArtwork(artwork);
    setArtworkModalOpen(true);
  };

  const navigateArtwork = (direction: "prev" | "next") => {
    if (!selectedArtwork) return;
    const currentIndex = archiveItems.findIndex((a) => a.id === selectedArtwork.id);
    const newIndex = direction === "prev" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex >= 0 && newIndex < archiveItems.length) {
      setSelectedArtwork(archiveItems[newIndex]);
    }
  };

  const scrollToArchive = (e: React.MouseEvent) => {
    e.preventDefault();
    const archiveSection = document.getElementById("archive");
    if (archiveSection) {
      archiveSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Load Animation
      const heroTl = gsap.timeline();
      heroTl
        .fromTo(".hero-title-line", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" })
        .fromTo(".hero-portrait", { x: 100, opacity: 0, scale: 1.06 }, { x: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" }, "-=0.8")
        .fromTo(".hero-cta", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.6");

      // Hero Scroll Animation
      const heroScrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=130%",
          pin: true,
          scrub: 0.6,
        },
      });

      heroScrollTl
        .fromTo(".hero-portrait", { x: 0, opacity: 1, rotate: 0 }, { x: "55vw", opacity: 0, rotate: 2, ease: "power2.in" }, 0.7)
        .fromTo(".hero-title-group", { x: 0, opacity: 1 }, { x: "-18vw", opacity: 0, ease: "power2.in" }, 0.7)
        .fromTo(".hero-cta", { y: 0, opacity: 1 }, { y: "10vh", opacity: 0, ease: "power2.in" }, 0.7);

      // Manifesto Section
      const manifestoTl = gsap.timeline({
        scrollTrigger: {
          trigger: manifestoRef.current,
          start: "top top",
          end: "+=130%",
          pin: true,
          scrub: 0.6,
        },
      });

      manifestoTl
        .fromTo(".manifesto-left", { x: "-50vw", opacity: 0 }, { x: 0, opacity: 1, ease: "none" }, 0)
        .fromTo(".manifesto-right", { x: "60vw", opacity: 0, scale: 1.08 }, { x: 0, opacity: 1, scale: 1, ease: "none" }, 0)
        .fromTo(".manifesto-headline span", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.02, ease: "none" }, 0.05)
        .fromTo(".manifesto-body", { y: 20, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.1)
        .fromTo(".manifesto-cta", { y: 15, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.15)
        .to(".manifesto-left", { x: "-18vw", opacity: 0, ease: "power2.in" }, 0.7)
        .to(".manifesto-right", { x: "-10vw", opacity: 0.3, ease: "power2.in" }, 0.7);

      // Process Section
      const processTl = gsap.timeline({
        scrollTrigger: {
          trigger: processRef.current,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.6,
        },
      });

      processTl
        .fromTo(".process-left", { x: "-70vw", opacity: 0, scale: 1.06 }, { x: 0, opacity: 1, scale: 1, ease: "none" }, 0)
        .fromTo(".process-right", { x: "50vw", opacity: 0 }, { x: 0, opacity: 1, ease: "none" }, 0)
        .fromTo(".process-label", { opacity: 0 }, { opacity: 1, ease: "none" }, 0.08)
        .fromTo(".process-headline span", { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.02, ease: "none" }, 0.1)
        .fromTo(".process-body", { y: 18, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.12)
        .fromTo(".process-cta", { y: 14, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.15)
        .to(".process-left", { x: "10vw", opacity: 0.3, ease: "power2.in" }, 0.7)
        .to(".process-right", { x: "18vw", opacity: 0.2, ease: "power2.in" }, 0.7);

      // Showcase 1
      const showcase1Tl = gsap.timeline({
        scrollTrigger: {
          trigger: showcase1Ref.current,
          start: "top top",
          end: "+=130%",
          pin: true,
          scrub: 0.6,
        },
      });

      showcase1Tl
        .fromTo(".showcase1-bg", { scale: 1.14, x: "10vw", opacity: 0 }, { scale: 1, x: 0, opacity: 1, ease: "none" }, 0)
        .fromTo(".showcase1-inkbar", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0.1)
        .fromTo(".showcase1-title span", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.03, ease: "none" }, 0.12)
        .fromTo(".showcase1-caption", { y: 20, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.18)
        .to(".showcase1-bg", { scale: 1.06, x: "-8vw", opacity: 0.3, ease: "power2.in" }, 0.7)
        .to(".showcase1-title", { y: "18vh", opacity: 0.2, ease: "power2.in" }, 0.7);

      // Archive Section
      gsap.fromTo(
        ".archive-heading",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: archiveRef.current,
            start: "top 80%",
            end: "top 50%",
            scrub: 1,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".bento-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 60%",
              scrub: 1,
            },
          },
        );
      });

      // Showcase 2
      const showcase2Tl = gsap.timeline({
        scrollTrigger: {
          trigger: showcase2Ref.current,
          start: "top top",
          end: "+=130%",
          pin: true,
          scrub: 0.6,
        },
      });

      showcase2Tl
        .fromTo(".showcase2-bg", { scale: 1.14, x: "-10vw", opacity: 0 }, { scale: 1, x: 0, opacity: 1, ease: "none" }, 0)
        .fromTo(".showcase2-inkbar", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0.1)
        .fromTo(".showcase2-title span", { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.03, ease: "none" }, 0.12)
        .fromTo(".showcase2-caption", { y: 20, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.18)
        .to(".showcase2-bg", { scale: 1.06, x: "8vw", opacity: 0.3, ease: "power2.in" }, 0.7)
        .to(".showcase2-title", { y: "22vh", opacity: 0.2, ease: "power2.in" }, 0.7);

      // Commission Section
      const commissionTl = gsap.timeline({
        scrollTrigger: {
          trigger: commissionRef.current,
          start: "top top",
          end: "+=140%",
          pin: true,
          scrub: 0.6,
        },
      });

      commissionTl
        .fromTo(".commission-left", { x: "-70vw", opacity: 0, scale: 1.06 }, { x: 0, opacity: 1, scale: 1, ease: "none" }, 0)
        .fromTo(".commission-right", { x: "50vw", opacity: 0 }, { x: 0, opacity: 1, ease: "none" }, 0)
        .fromTo(".commission-label", { opacity: 0 }, { opacity: 1, ease: "none" }, 0.08)
        .fromTo(".commission-headline span", { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.02, ease: "none" }, 0.1)
        .fromTo(".commission-body", { y: 18, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.12)
        .fromTo(".commission-cta", { y: 14, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, ease: "none" }, 0.15)
        .fromTo(".commission-secondary", { opacity: 0 }, { opacity: 1, ease: "none" }, 0.2)
        .to(".commission-left", { x: "10vw", opacity: 0.3, ease: "power2.in" }, 0.7)
        .to(".commission-right", { x: "18vw", opacity: 0.2, ease: "power2.in" }, 0.7);
    });

    return () => ctx.revert();
  }, []);

  // Global Snap removed as per user request

  return (
    <div className="relative bg-void min-h-screen">
      {/* Film Grain & Vignette */}
      <div className="grain-overlay" />
      <div className="vignette" />

      <Navigation onCommissionClick={() => setCommissionOpen(true)} />

      {/* Section 1: Hero */}
      <section ref={heroRef} className="section-pinned bg-void z-10">
        <div className="absolute inset-0 flex flex-col lg:flex-row items-center justify-center lg:justify-start">
          <div className="hero-title-group absolute left-[4vw] lg:left-[6vw] top-[12vh] lg:top-[10vh] z-[10] lg:z-[2]">
            <h1 className="font-gothic text-bone leading-[0.92]" style={{ fontSize: "clamp(32px, 10vw, 140px)" }}>
              <span className="hero-title-line block">VISIONS</span>
              <span className="hero-title-line block">FROM THE</span>
              <span className="hero-title-line block">VOID</span>
            </h1>
          </div>

          <div className="hero-portrait absolute left-[4vw] lg:left-[52vw] top-[38vh] lg:top-[10vh] w-[92vw] lg:w-[42vw] h-[42vh] lg:h-[80vh] border border-ink overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
            <img src="/images/hero_portrait.jpg" alt="Dark portrait" className="w-full h-full object-cover" />
          </div>

          <div className="hero-cta absolute left-[4vw] lg:left-[6vw] top-[82vh] lg:top-[82vh]">
            <a href="#archive" onClick={scrollToArchive} className="btn-sharp mb-2 md:mb-4 inline-block">
              Enter the Archive
            </a>
            <p className="font-mono-label text-[10px] md:text-xs text-ash tracking-[0.12em]">Album covers · Merch · Dark illustration</p>
          </div>
        </div>
      </section>

      {/* Section 2: Manifesto */}
      <section ref={manifestoRef} className="section-pinned bg-void z-20">
        <div className="absolute inset-0 flex flex-col lg:flex-row items-center justify-center lg:justify-start">
          <div className="manifesto-left absolute left-[4vw] lg:left-[6vw] top-[12vh] lg:top-[20vh] z-[20] w-full lg:w-[42vw] flex flex-col justify-start lg:justify-center px-[5vw] lg:px-0 pt-[10vh] lg:pt-0">
            <h2 className="manifesto-headline font-gothic text-bone leading-[0.92] mb-6 lg:mb-12" style={{ fontSize: "clamp(28px, 8vw, 92px)" }}>
              <span className="inline-block">DARKNESS</span>
              <span className="inline-block ml-2 lg:ml-4">IS</span>
              <span className="inline-block ml-2 lg:ml-4">A</span>
              <span className="block">LANGUAGE</span>
            </h2>
            <p className="manifesto-body text-ash text-sm md:text-base lg:text-lg leading-relaxed max-w-full lg:max-w-[30vw] mb-6 lg:mb-12 bg-void/80 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-4 lg:p-0 rounded-lg lg:rounded-none">
              I compose in shadows—high contrast, religious iconography, and the anatomy of grief. Every piece is built to live on vinyl, fabric, and walls.
            </p>
            <Link to="/manifesto" className="manifesto-cta btn-sharp w-fit inline-block">
              Read the manifesto
            </Link>
          </div>
          <div className="manifesto-right absolute right-0 top-0 w-full lg:w-[60vw] h-[45vh] lg:h-full z-[10]">
            <img src="/images/manifesto_artwork.jpg" alt="Manifesto artwork" className="w-full h-full object-cover opacity-60 lg:opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-r from-void via-transparent to-transparent lg:hidden" />
          </div>
        </div>
      </section>

      {/* Section 3: Process */}
      <section ref={processRef} className="section-pinned bg-void z-30">
        <div className="absolute inset-0 flex flex-col lg:flex-row items-center justify-center lg:justify-end">
          <div className="process-left absolute left-0 top-0 w-full lg:w-[60vw] h-[45vh] lg:h-full z-[10]">
            <img src="/images/process_artwork.jpg" alt="Process artwork" className="w-full h-full object-cover opacity-60 lg:opacity-100" />
            <div className="absolute inset-0 bg-gradient-to-l from-void via-transparent to-transparent lg:hidden" />
          </div>
          <div className="process-right absolute right-[4vw] lg:right-auto lg:left-[40vw] top-[12vh] lg:top-[20vh] z-[20] w-full lg:w-[50vw] flex flex-col justify-start lg:justify-center items-start lg:items-end px-[5vw] lg:px-0 pt-[10vh] lg:pt-0">
            <div className="hidden lg:block absolute left-[-2vw] top-0 bottom-0 w-px bg-ink/20" />
            <span className="process-label font-mono-label text-xs text-ash tracking-[0.18em] uppercase mb-4 lg:mb-6">Process</span>
            <h2 className="process-headline font-gothic text-bone leading-[0.92] mb-6 lg:mb-12 text-left lg:text-right" style={{ fontSize: "clamp(28px, 8vw, 92px)" }}>
              <span className="block">BUILT FOR</span>
              <span className="block">THE</span>
              <span className="block">UNDERGROUND</span>
            </h2>
            <p className="process-body text-ash text-sm md:text-base lg:text-lg leading-relaxed max-w-full lg:max-w-[30vw] mb-6 lg:mb-12 bg-void/80 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-4 lg:p-0 rounded-lg lg:rounded-none text-left lg:text-right">
              Album covers, back prints, patches, and tour posters—designed as a system. One world. Many formats.
            </p>
            <Link to="/deliverables" className="process-cta btn-sharp w-fit inline-block">
              See deliverables
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Showcase 1 */}
      <section ref={showcase1Ref} className="section-pinned z-40">
        <div className="showcase1-bg absolute inset-0">
          <img src="/images/showcase_crown.jpg" alt="Crown of Thorns" className="w-full h-full object-cover" />
        </div>
        <div className="showcase1-inkbar absolute left-0 bottom-[6vh] w-full lg:w-[90vw] h-[14vh] lg:h-[18vh] bg-void/55" />
        <div className="absolute left-[4vw] lg:left-[6vw] bottom-[8vh] z-10">
          <h2 className="showcase1-title font-gothic text-bone leading-[0.92]" style={{ fontSize: "clamp(28px, 9vw, 120px)" }}>
            <span className="block">CROWN</span>
            <span className="block">OF THORNS</span>
          </h2>
        </div>
        <div className="showcase1-caption absolute right-[4vw] lg:right-[6vw] bottom-[6vh] lg:bottom-[10vh] z-10">
          <p className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.12em]">Personal work · Ink on paper · 2024</p>
        </div>
      </section>

      {/* Section 5: Archive */}
      <section id="archive" ref={archiveRef} className="relative bg-void z-50 py-[8vh] lg:py-[10vh] px-[4vw] lg:px-[6vw] scroll-mt-20">
        <div className="archive-heading mb-[4vh] lg:mb-[6vh]">
          <h2 className="font-gothic text-bone mb-2 lg:mb-4" style={{ fontSize: "clamp(32px, 10vw, 92px)" }}>
            THE ARCHIVE
          </h2>
          <p className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.12em]">Selected covers, prints, and merch systems.</p>
        </div>

        <div className="bento-grid">
          {archiveItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openArtworkModal(item)}
              className={`bento-card relative overflow-hidden border border-ink group cursor-pointer ${item.size === "large" ? "bento-item-large" : item.size === "small" ? "bento-item-small" : "bento-item-medium"}`}
            >
              <img src={item.image} alt={item.title} className="w-full h-full object-cover img-grayscale group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 lg:bottom-4 left-3 lg:left-4">
                <span className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.12em] uppercase block mb-1">{item.type}</span>
                <span className="font-gothic text-lg lg:text-xl text-bone">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 6: Showcase 2 */}
      <section ref={showcase2Ref} className="section-pinned z-[60]">
        <div className="showcase2-bg absolute inset-0">
          <img src="/images/showcase_anatomy.jpg" alt="Anatomy of Grief" className="w-full h-full object-cover" />
        </div>
        <div className="showcase2-inkbar absolute left-0 bottom-[6vh] w-full lg:w-[90vw] h-[14vh] lg:h-[18vh] bg-void/55" />
        <div className="absolute left-[4vw] lg:left-[6vw] bottom-[8vh] z-10">
          <h2 className="showcase2-title font-gothic text-bone leading-[0.92]" style={{ fontSize: "clamp(28px, 9vw, 120px)" }}>
            <span className="block">ANATOMY</span>
            <span className="block">OF GRIEF</span>
          </h2>
        </div>
        <div className="showcase2-caption absolute right-[4vw] lg:right-[6vw] bottom-[6vh] lg:bottom-[10vh] z-10">
          <p className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.12em]">Commission · Death metal LP · 2025</p>
        </div>
      </section>

      {/* Section 7: Commission */}
      <section ref={commissionRef} className="section-pinned bg-void z-[70]">
        <div className="absolute inset-0 flex flex-col-reverse lg:flex-row">
          <div className="commission-left w-full lg:w-[58vw] h-[45vh] lg:h-full">
            <img src="/images/commission_artwork.jpg" alt="Commission artwork" className="w-full h-full object-cover" />
          </div>
          <div className="commission-right relative w-full lg:w-[42vw] h-[55vh] lg:h-full bg-charcoal flex flex-col justify-start lg:justify-center items-start lg:items-end px-[5vw] lg:px-[6vw] pt-[10vh] lg:pt-0">
            <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-ink/20" />
            <span className="commission-label font-mono-label text-xs text-ash tracking-[0.18em] uppercase mb-4 lg:mb-6">Commissions</span>
            <h2 className="commission-headline font-gothic text-bone leading-[0.92] mb-6 lg:mb-12 text-left lg:text-right" style={{ fontSize: "clamp(28px, 8vw, 92px)" }}>
              <span className="block">COMMISSION</span>
              <span className="block">A WORLD</span>
            </h2>
            <p className="commission-body text-ash text-sm md:text-base lg:text-lg leading-relaxed max-w-full lg:max-w-[30vw] mb-6 lg:mb-8 text-left lg:text-right">
              Tell me the tone: doom, black metal, hardcore, or something unnameable. I'll build the visuals—covers, layouts, and merch.
            </p>
            <button onClick={() => setCommissionOpen(true)} className="commission-cta btn-sharp w-fit mb-3 lg:mb-4">
              Request a project
            </button>
            <a href="#" className="commission-secondary font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.12em] uppercase flex items-center gap-2 hover:text-crimson transition-colors">
              <Download size={12} />
              Download pricing (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Section 8: Contact */}
      <section id="contact" className="relative bg-charcoal z-[80] min-h-screen">
        <div className="flex flex-col lg:flex-row">
          <div className="contact-content w-full lg:w-[55vw] px-[5vw] lg:px-[6vw] py-[8vh] lg:py-[10vh]">
            <h2 className="font-gothic text-bone mb-4 lg:mb-6" style={{ fontSize: "clamp(32px, 10vw, 92px)" }}>
              Summon the work.
            </h2>
            <p className="text-ash text-sm md:text-base lg:text-lg leading-relaxed mb-8 lg:mb-12 max-w-md">For commissions, licensing, and collaborations—send a message. I reply within 2–3 business days.</p>
            <div className="mb-8 lg:mb-12">
              <a href="mailto:hello@voidarchive.studio" className="font-mono-label text-sm text-bone tracking-[0.08em] block mb-2 hover:text-crimson transition-colors">
                hello@voidarchive.studio
              </a>
              <span className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.12em]">Based in the dark hours · Worldwide shipping</span>
            </div>
            <form className="space-y-6 lg:space-y-8 max-w-md">
              <div>
                <label className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.18em] uppercase block mb-2">Name</label>
                <input type="text" className="input-brutalist" placeholder="Your name" />
              </div>
              <div>
                <label className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.18em] uppercase block mb-2">Email</label>
                <input type="email" className="input-brutalist" placeholder="your@email.com" />
              </div>
              <div>
                <label className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.18em] uppercase block mb-2">Project type</label>
                <input type="text" className="input-brutalist" placeholder="Album cover / Merch / etc." />
              </div>
              <div>
                <label className="font-mono-label text-[10px] lg:text-xs text-ash tracking-[0.18em] uppercase block mb-2">Message</label>
                <textarea className="input-brutalist resize-none" rows={4} placeholder="Tell me about your project..." />
              </div>
              <button type="submit" className="btn-sharp flex items-center gap-2">
                Send message
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
          <div className="contact-portrait hidden lg:block w-[45vw] min-h-screen">
            <img src="/images/contact_portrait.jpg" alt="Contact portrait" className="w-full h-full object-cover" />
          </div>
        </div>
        <Footer />
      </section>

      {/* Modals */}
      <CommissionModal isOpen={commissionOpen} onClose={() => setCommissionOpen(false)} />
      <ArtworkModal
        artwork={selectedArtwork}
        isOpen={artworkModalOpen}
        onClose={() => setArtworkModalOpen(false)}
        onPrev={() => navigateArtwork("prev")}
        onNext={() => navigateArtwork("next")}
        hasPrev={selectedArtwork ? archiveItems.findIndex((a) => a.id === selectedArtwork.id) > 0 : false}
        hasNext={selectedArtwork ? archiveItems.findIndex((a) => a.id === selectedArtwork.id) < archiveItems.length - 1 : false}
      />
    </div>
  );
}
