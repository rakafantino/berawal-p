import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { gsap } from "gsap";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { CommissionModal } from "../components/modals/CommissionModal";
import { ArrowLeft, ArrowRight, Calendar, User, Tag, Layers } from "lucide-react";

interface Artwork {
  id: number;
  title: string;
  type: string;
  image: string;
  description: string;
  year: string;
  client: string;
  medium: string;
  tags: string[];
  related: number[];
}

const artworksData: Artwork[] = [
  {
    id: 1,
    title: "Ritual",
    type: "Album Cover",
    image: "/images/archive_ritual.jpg",
    description:
      "A dark invocation of occult symbolism and forbidden knowledge. This piece was created for a black metal debut album, drawing inspiration from medieval grimoires and ceremonial magic traditions. The central figure represents the conjurer, surrounded by protective sigils and the watching eyes of ancient entities.",
    year: "2024",
    client: "Nihil Eterna",
    medium: "Digital illustration, mixed media",
    tags: ["black metal", "occult", "sigils", "ritual", "dark fantasy"],
    related: [2, 5, 7],
  },
  {
    id: 2,
    title: "Severed",
    type: "Single Artwork",
    image: "/images/archive_severed.jpg",
    description:
      "An exploration of bondage and liberation. The chains represent both constraint and connection—the ties that bind us to our past, our pain, and our power. Created for a deathcore single about breaking free from toxic cycles.",
    year: "2024",
    client: "Chains of Decay",
    medium: "Digital illustration",
    tags: ["deathcore", "chains", "horror", "abstract"],
    related: [1, 6, 8],
  },
  {
    id: 3,
    title: "Relic",
    type: "Tour Poster",
    image: "/images/archive_relic.jpg",
    description: "A sacred object of worship, corrupted by time and devotion. This piece was created for a doom metal band's European tour, featuring a relic that has been venerated until it became something monstrous.",
    year: "2025",
    client: "Cathedral of Bones",
    medium: "Digital illustration, 3D render",
    tags: ["doom metal", "relic", "sacred", "horror"],
    related: [4, 7, 1],
  },
  {
    id: 4,
    title: "Ash",
    type: "Merch System",
    image: "/images/archive_ash.jpg",
    description:
      "The aftermath of destruction. A cathedral burns, its sacred geometry collapsing into ruin. This visual identity was created for a post-metal band, representing the beauty that can be found in decay and the cyclical nature of creation and destruction.",
    year: "2024",
    client: "Ashen Remains",
    medium: "Digital illustration, matte painting",
    tags: ["post-metal", "ruins", "cathedral", "apocalyptic"],
    related: [3, 8, 2],
  },
  {
    id: 5,
    title: "Hymn",
    type: "Back Print",
    image: "/images/archive_hymn.jpg",
    description: "Sacred words twisted into blasphemy. This typographic piece was created for a blackened death metal band, featuring their logo rendered in a style that evokes both religious manuscripts and death metal aesthetics.",
    year: "2025",
    client: "Herald of Demons",
    medium: "Digital typography, hand-lettering",
    tags: ["typography", "logo", "blackened death", "gothic"],
    related: [1, 7, 3],
  },
  {
    id: 6,
    title: "Wound",
    type: "Vinyl Layout",
    image: "/images/archive_wound.jpg",
    description: "The body as canvas, the flesh as medium. This anatomical horror piece was created for a grindcore band's vinyl release, exploring themes of bodily autonomy, medical trauma, and the fragility of the human form.",
    year: "2024",
    client: "Surgical Steel",
    medium: "Digital illustration, anatomical reference",
    tags: ["grindcore", "anatomical", "horror", "medical"],
    related: [2, 8, 4],
  },
  {
    id: 7,
    title: "Idol",
    type: "Patch Design",
    image: "/images/archive_idol.jpg",
    description: "An embroidered sigil of devotion. This patch design was created for fans of occult metal, featuring a complex symbol that combines elements of traditional occultism with modern extreme metal aesthetics.",
    year: "2025",
    client: "Void Worship",
    medium: "Vector illustration, embroidery-ready",
    tags: ["patch", "occult", "sigil", "embroidered"],
    related: [1, 3, 5],
  },
  {
    id: 8,
    title: "Procession",
    type: "Poster Triptych",
    image: "/images/archive_procession.jpg",
    description: "A three-part descent into madness. This triptych was created for a progressive metal band's concept tour, telling the story of a protagonist's journey from sanity to transcendence through horror.",
    year: "2024",
    client: "Descent into Chaos",
    medium: "Digital illustration, sequential art",
    tags: ["progressive metal", "triptych", "sequential", "concept art"],
    related: [4, 6, 2],
  },
];

export function ArtworkDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const artworkId = parseInt(id || "1");
  const artwork = artworksData.find((a) => a.id === artworkId);
  const currentIndex = artworksData.findIndex((a) => a.id === artworkId);
  const prevArtwork = currentIndex > 0 ? artworksData[currentIndex - 1] : null;
  const nextArtwork = currentIndex < artworksData.length - 1 ? artworksData[currentIndex + 1] : null;

  useEffect(() => {
    if (!artwork) {
      navigate("/");
      return;
    }

    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      gsap.fromTo(".artwork-hero", { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" });
      gsap.fromTo(".artwork-info", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.3, ease: "power3.out" });
    }, contentRef);

    return () => ctx.revert();
  }, [artwork, navigate]);

  if (!artwork) return null;

  const relatedArtworks = artwork.related.map((id) => artworksData.find((a) => a.id === id)).filter(Boolean) as Artwork[];

  return (
    <div ref={contentRef} className="min-h-screen bg-void">
      <Navigation onCommissionClick={() => setCommissionOpen(true)} />

      {/* Back Navigation */}
      <div className="fixed top-20 left-4 md:left-6 z-30">
        <Link to="/#archive" className="flex items-center gap-2 text-ash hover:text-bone transition-colors bg-void/80 backdrop-blur-sm px-3 py-2">
          <ArrowLeft size={16} />
          <span className="font-mono-label text-xs tracking-[0.12em] uppercase">Back to Archive</span>
        </Link>
      </div>

      {/* Hero Image */}
      <section className="artwork-hero relative h-[60vh] md:h-[80vh] overflow-hidden">
        <img src={artwork.image} alt={artwork.title} className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"}`} onLoad={() => setImageLoaded(true)} />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/50" />

        {/* Navigation Arrows */}
        {prevArtwork && (
          <Link to={`/artwork/${prevArtwork.id}`} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 border border-ink flex items-center justify-center text-bone hover:border-crimson hover:bg-crimson transition-colors">
            <ArrowLeft size={20} />
          </Link>
        )}
        {nextArtwork && (
          <Link
            to={`/artwork/${nextArtwork.id}`}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 border border-ink flex items-center justify-center text-bone hover:border-crimson hover:bg-crimson transition-colors"
          >
            <ArrowRight size={20} />
          </Link>
        )}
      </section>

      {/* Info Section */}
      <section className="artwork-info px-[5vw] lg:px-[6vw] py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-3">{artwork.type}</span>
            <h1 className="font-gothic text-4xl md:text-6xl lg:text-7xl text-bone mb-4">{artwork.title}</h1>
          </div>

          {/* Meta Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 border-y border-ink/50 py-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Calendar size={14} className="text-crimson" />
                <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase">Year</span>
              </div>
              <span className="text-bone">{artwork.year}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <User size={14} className="text-crimson" />
                <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase">Client</span>
              </div>
              <span className="text-bone">{artwork.client}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Layers size={14} className="text-crimson" />
                <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase">Medium</span>
              </div>
              <span className="text-bone">{artwork.medium}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Tag size={14} className="text-crimson" />
                <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase">Tags</span>
              </div>
              <span className="text-bone text-sm">{artwork.tags.slice(0, 2).join(", ")}...</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-10">
            <h2 className="font-gothic text-2xl text-bone mb-4">About This Piece</h2>
            <p className="text-ash text-base md:text-lg leading-relaxed">{artwork.description}</p>
          </div>

          {/* Tags */}
          <div className="mb-10">
            <h3 className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {artwork.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 border border-ink text-ash text-xs font-mono-label tracking-[0.08em] uppercase hover:border-crimson hover:text-bone transition-colors cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Related Works */}
          {relatedArtworks.length > 0 && (
            <div>
              <h2 className="font-gothic text-2xl text-bone mb-6">Related Works</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {relatedArtworks.map((related) => (
                  <Link key={related.id} to={`/artwork/${related.id}`} className="group relative aspect-square overflow-hidden border border-ink hover:border-crimson transition-colors">
                    <img src={related.image} alt={related.title} className="w-full h-full object-cover img-grayscale group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase block mb-1">{related.type}</span>
                      <span className="font-gothic text-lg text-bone">{related.title}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Next/Prev Navigation */}
      <section className="border-t border-ink">
        <div className="grid md:grid-cols-2">
          {prevArtwork ? (
            <Link to={`/artwork/${prevArtwork.id}`} className="group p-6 md:p-10 border-b md:border-b-0 md:border-r border-ink hover:bg-charcoal transition-colors">
              <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Previous</span>
              <div className="flex items-center gap-4">
                <ArrowLeft size={20} className="text-crimson group-hover:-translate-x-1 transition-transform" />
                <div>
                  <span className="font-gothic text-xl md:text-2xl text-bone block">{prevArtwork.title}</span>
                  <span className="text-ash text-sm">{prevArtwork.type}</span>
                </div>
              </div>
            </Link>
          ) : (
            <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-ink opacity-30">
              <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase">No previous artwork</span>
            </div>
          )}

          {nextArtwork ? (
            <Link to={`/artwork/${nextArtwork.id}`} className="group p-6 md:p-10 hover:bg-charcoal transition-colors text-right">
              <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Next</span>
              <div className="flex items-center gap-4 justify-end">
                <div>
                  <span className="font-gothic text-xl md:text-2xl text-bone block">{nextArtwork.title}</span>
                  <span className="text-ash text-sm">{nextArtwork.type}</span>
                </div>
                <ArrowRight size={20} className="text-crimson group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ) : (
            <div className="p-6 md:p-10 opacity-30 text-right">
              <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase">No next artwork</span>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <CommissionModal isOpen={commissionOpen} onClose={() => setCommissionOpen(false)} />
    </div>
  );
}
