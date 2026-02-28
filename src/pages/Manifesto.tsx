import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { CommissionModal } from '../components/modals/CommissionModal';
import { useState } from 'react';
import { ArrowRight, Skull, Eye, Flame, Cross } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Manifesto() {
  const [commissionOpen, setCommissionOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate sections on scroll
      gsap.utils.toArray<HTMLElement>('.manifesto-section').forEach((section) => {
        gsap.fromTo(section,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            }
          }
        );
      });

      // Animate quote marks
      gsap.fromTo('.quote-mark',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: '.quote-section',
            start: 'top 70%',
          }
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, []);

  const principles = [
    {
      icon: Skull,
      title: 'Death as Muse',
      description: 'Memento mori is not a cliché—it is the fundamental truth that gives art its urgency. Every piece I create carries the weight of mortality.'
    },
    {
      icon: Eye,
      title: 'Visual Blasphemy',
      description: 'Religious iconography, subverted. Sacred symbols stripped of their comfort and reforged as weapons of aesthetic terror.'
    },
    {
      icon: Flame,
      title: 'Controlled Chaos',
      description: 'There is structure in the void. Every splatter of ink, every jagged line serves a compositional purpose. Chaos is calculated.'
    },
    {
      icon: Cross,
      title: 'Ritual Process',
      description: 'Creation is ceremony. From the first sketch to the final print, each step is performed with intention and reverence for the craft.'
    }
  ];

  return (
    <div ref={contentRef} className="min-h-screen bg-void">
      <Navigation onCommissionClick={() => setCommissionOpen(true)} />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/images/manifesto_artwork.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-void via-void/80 to-void" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-6">
            The Philosophy
          </span>
          <h1 className="font-gothic text-5xl md:text-7xl lg:text-8xl text-bone mb-8 leading-[0.92]">
            DARKNESS IS<br />A LANGUAGE
          </h1>
          <p className="text-ash text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            I do not create "dark art." I compose in shadows—high contrast, 
            religious iconography, and the anatomy of grief.
          </p>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-ash to-transparent" />
        </div>
      </section>

      {/* Main Quote Section */}
      <section className="quote-section py-20 md:py-32 px-6">
        <div className="max-w-4xl mx-auto relative">
          <span className="quote-mark font-gothic text-[120px] md:text-[200px] text-crimson/20 absolute -top-16 md:-top-24 -left-4 md:-left-8 leading-none">
            "
          </span>
          <blockquote className="manifesto-section relative z-10">
            <p className="font-gothic text-2xl md:text-4xl lg:text-5xl text-bone leading-tight mb-8">
              Every piece is built to live on vinyl, fabric, and walls. 
              It must survive the mosh pit, the tour van, and the passage of time.
            </p>
            <footer className="font-mono-label text-xs text-ash tracking-[0.12em] uppercase">
              — The Architect of Nightmares
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Principles Grid */}
      <section className="py-20 md:py-32 px-[5vw] lg:px-[6vw]">
        <div className="max-w-6xl mx-auto">
          <div className="manifesto-section mb-16">
            <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-4">
              Core Principles
            </span>
            <h2 className="font-gothic text-4xl md:text-5xl lg:text-6xl text-bone">
              THE CREED
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="manifesto-section border border-ink p-6 md:p-8 hover:border-crimson/50 transition-colors group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 border border-ink flex items-center justify-center group-hover:border-crimson transition-colors">
                    <principle.icon size={20} className="text-crimson" />
                  </div>
                  <div>
                    <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase block mb-1">
                      0{index + 1}
                    </span>
                    <h3 className="font-gothic text-2xl md:text-3xl text-bone">
                      {principle.title}
                    </h3>
                  </div>
                </div>
                <p className="text-ash text-sm md:text-base leading-relaxed pl-16">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 px-[5vw] lg:px-[6vw] bg-charcoal">
        <div className="max-w-6xl mx-auto">
          <div className="manifesto-section mb-16">
            <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-4">
              The Method
            </span>
            <h2 className="font-gothic text-4xl md:text-5xl lg:text-6xl text-bone mb-6">
              FROM VOID TO FORM
            </h2>
            <p className="text-ash text-lg max-w-2xl">
              The journey from concept to final artwork is a descent into the unknown. 
              Each project follows a ritualized process.
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                step: '01',
                title: 'Invocation',
                description: 'We begin with a conversation. Tell me your vision, your influences, the feeling you want to evoke. I listen for the silence between your words.'
              },
              {
                step: '02',
                title: 'Divination',
                description: 'Research and reference gathering. I immerse myself in your world—your music, your lyrics, your existing visual language. I seek the symbols that will resonate.'
              },
              {
                step: '03',
                title: 'Manifestation',
                description: 'The sketch phase. Rough concepts emerge from the void. We iterate, refine, and sharpen the vision until it cuts.'
              },
              {
                step: '04',
                title: 'Transmutation',
                description: 'Final artwork production. Every line, every shadow is placed with intention. The piece reaches its final, terrifying form.'
              },
              {
                step: '05',
                title: 'Delivery',
                description: 'Print-ready files, mockups, and all deliverables. Your vision, ready to be unleashed upon the world.'
              }
            ].map((phase) => (
              <div
                key={phase.step}
                className="manifesto-section flex flex-col md:flex-row gap-6 md:gap-10 border-b border-ink/50 pb-8"
              >
                <span className="font-gothic text-4xl md:text-5xl text-crimson/40 w-20 shrink-0">
                  {phase.step}
                </span>
                <div>
                  <h3 className="font-gothic text-2xl md:text-3xl text-bone mb-3">
                    {phase.title}
                  </h3>
                  <p className="text-ash text-sm md:text-base leading-relaxed max-w-2xl">
                    {phase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6 text-center">
        <div className="manifesto-section max-w-3xl mx-auto">
          <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-6">
            The Invitation
          </span>
          <h2 className="font-gothic text-4xl md:text-6xl text-bone mb-6">
            JOIN THE VOID
          </h2>
          <p className="text-ash text-lg mb-10">
            If this philosophy resonates with your vision, let us create something 
            that will outlive us both.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCommissionOpen(true)}
              className="btn-sharp flex items-center justify-center gap-2"
            >
              Request a Commission
              <ArrowRight size={16} />
            </button>
            <a href="/deliverables" className="btn-sharp">
              View Deliverables
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <CommissionModal isOpen={commissionOpen} onClose={() => setCommissionOpen(false)} />
    </div>
  );
}
