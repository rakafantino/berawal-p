import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { CommissionModal } from '../components/modals/CommissionModal';
import { 
  Disc3, 
  Shirt, 
  FileImage, 
  Palette, 
  Package, 
  PenTool,
  Check,
  ArrowRight,
  Clock,
  DollarSign,
  MessageSquare
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Deliverables() {
  const [commissionOpen, setCommissionOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.deliverable-card').forEach((card, i) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 60%',
              scrub: 1,
            }
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.pricing-card').forEach((card, i) => {
        gsap.fromTo(card,
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            delay: i * 0.15,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            }
          }
        );
      });
    }, contentRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      icon: Disc3,
      title: 'Album Artwork',
      description: 'Full cover designs for LPs, CDs, and digital releases. Front, back, insert, and vinyl label artwork.',
      deliverables: ['Front cover', 'Back cover with tracklist', 'Insert/spread', 'Vinyl labels', 'Digital assets'],
      startingPrice: '$1,500'
    },
    {
      icon: FileImage,
      title: 'Single Artwork',
      description: 'Standalone artwork for singles, EPs, and promotional releases.',
      deliverables: ['Square artwork (3000x3000px)', 'Social media variants', 'Banner versions'],
      startingPrice: '$800'
    },
    {
      icon: Shirt,
      title: 'Merch Design',
      description: 'T-shirts, hoodies, patches, and tour merchandise that fans will wear with pride.',
      deliverables: ['Print-ready files', 'Mockups', 'Color variants', 'Size adaptations'],
      startingPrice: '$600'
    },
    {
      icon: Palette,
      title: 'Visual Identity',
      description: 'Complete visual systems including logos, typography, and brand guidelines.',
      deliverables: ['Logo suite', 'Color palette', 'Typography system', 'Brand guidelines', 'Social templates'],
      startingPrice: '$2,500'
    },
    {
      icon: Package,
      title: 'Tour Posters',
      description: 'Show posters, tour flyers, and promotional materials.',
      deliverables: ['11x17" poster', '18x24" poster', 'Social graphics', 'Digital banner'],
      startingPrice: '$500'
    },
    {
      icon: PenTool,
      title: 'Custom Illustration',
      description: 'One-off illustrations for specific needs—lyric videos, book covers, or personal projects.',
      deliverables: ['High-res artwork', 'Source files', 'Usage rights'],
      startingPrice: '$1,000'
    }
  ];

  const packages = [
    {
      name: 'The Single',
      price: '$800',
      description: 'Perfect for debut releases',
      features: [
        'Single artwork (3000x3000px)',
        '2 revision rounds',
        'Social media variants',
        '2-week turnaround'
      ],
      cta: 'Get Started'
    },
    {
      name: 'The Album',
      price: '$2,500',
      description: 'Complete album package',
      features: [
        'Full album artwork suite',
        '4 revision rounds',
        'Vinyl/CD/Digital formats',
        'Social media kit',
        '4-6 week turnaround',
        'Print-ready files'
      ],
      cta: 'Most Popular',
      highlighted: true
    },
    {
      name: 'The Empire',
      price: '$5,000+',
      description: 'Full visual identity',
      features: [
        'Everything in The Album',
        'Logo design',
        'Merch designs (3 items)',
        'Brand guidelines',
        'Unlimited revisions',
        '6-8 week turnaround'
      ],
      cta: 'Contact for Quote'
    }
  ];

  const processSteps = [
    {
      icon: MessageSquare,
      title: 'Consultation',
      description: 'We discuss your vision, influences, and goals. No commitment required.',
      time: '30-60 min'
    },
    {
      icon: DollarSign,
      title: 'Quote & Deposit',
      description: 'I provide a detailed quote. 50% deposit secures your spot in my schedule.',
      time: 'Within 48 hours'
    },
    {
      icon: PenTool,
      title: 'Creation',
      description: 'I work on your project, providing updates and seeking feedback at key stages.',
      time: 'Varies by project'
    },
    {
      icon: Check,
      title: 'Delivery',
      description: 'Final payment, then all files are delivered in every format you need.',
      time: 'Immediate'
    }
  ];

  return (
    <div ref={contentRef} className="min-h-screen bg-void">
      <Navigation onCommissionClick={() => setCommissionOpen(true)} />

      {/* Hero */}
      <section className="min-h-[70vh] flex items-center pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-6">
            Services & Pricing
          </span>
          <h1 className="font-gothic text-5xl md:text-7xl lg:text-8xl text-bone mb-8 leading-[0.92]">
            DELIVERABLES
          </h1>
          <p className="text-ash text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Every project is a ritual. From initial concept to final print, 
            I deliver artwork that commands attention and stands the test of time.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 px-[5vw] lg:px-[6vw]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-4">
              Services
            </span>
            <h2 className="font-gothic text-4xl md:text-5xl text-bone">
              WHAT I CREATE
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="deliverable-card border border-ink p-6 hover:border-crimson/50 transition-all group"
              >
                <div className="w-12 h-12 border border-ink flex items-center justify-center mb-4 group-hover:border-crimson transition-colors">
                  <service.icon size={20} className="text-crimson" />
                </div>
                
                <h3 className="font-gothic text-2xl text-bone mb-2">
                  {service.title}
                </h3>
                <p className="text-ash text-sm mb-4">
                  {service.description}
                </p>
                
                <div className="space-y-2 mb-6">
                  {service.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Check size={12} className="text-crimson" />
                      <span className="text-ash text-xs">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-ink/30">
                  <span className="font-mono-label text-xs text-ash tracking-[0.12em]">
                    Starting at
                  </span>
                  <span className="font-gothic text-xl text-bone">
                    {service.startingPrice}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 md:py-24 px-[5vw] lg:px-[6vw] bg-charcoal">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-4">
              Packages
            </span>
            <h2 className="font-gothic text-4xl md:text-5xl text-bone mb-4">
              CHOOSE YOUR PATH
            </h2>
            <p className="text-ash max-w-xl mx-auto">
            Pre-configured packages for common needs. Custom quotes available for unique projects.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`pricing-card border p-6 md:p-8 flex flex-col ${
                  pkg.highlighted 
                    ? 'border-crimson bg-crimson/5' 
                    : 'border-ink hover:border-crimson/50'
                } transition-colors`}
              >
                {pkg.highlighted && (
                  <span className="font-mono-label text-[10px] text-crimson tracking-[0.18em] uppercase mb-4">
                    Most Popular
                  </span>
                )}
                
                <h3 className="font-gothic text-2xl md:text-3xl text-bone mb-2">
                  {pkg.name}
                </h3>
                <p className="text-ash text-sm mb-4">{pkg.description}</p>
                
                <div className="font-gothic text-4xl text-bone mb-6">
                  {pkg.price}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={14} className="text-crimson mt-1 shrink-0" />
                      <span className="text-ash text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setCommissionOpen(true)}
                  className={`w-full py-3 font-mono-label text-xs tracking-[0.18em] uppercase transition-colors ${
                    pkg.highlighted
                      ? 'bg-crimson text-bone hover:bg-crimson/80'
                      : 'border border-ink text-bone hover:border-crimson hover:bg-crimson'
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24 px-[5vw] lg:px-[6vw]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-4">
              How It Works
            </span>
            <h2 className="font-gothic text-4xl md:text-5xl text-bone">
              THE PROCESS
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={step.title} className="deliverable-card text-center">
                <div className="w-16 h-16 border border-ink flex items-center justify-center mx-auto mb-4">
                  <step.icon size={24} className="text-crimson" />
                </div>
                <span className="font-gothic text-3xl text-crimson/30 block mb-2">
                  0{index + 1}
                </span>
                <h3 className="font-gothic text-xl text-bone mb-2">
                  {step.title}
                </h3>
                <p className="text-ash text-sm mb-3">
                  {step.description}
                </p>
                <div className="flex items-center justify-center gap-1 text-ash/60">
                  <Clock size={12} />
                  <span className="font-mono-label text-[10px] tracking-[0.12em]">
                    {step.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 px-[5vw] lg:px-[6vw] bg-charcoal">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-4">
              FAQ
            </span>
            <h2 className="font-gothic text-4xl md:text-5xl text-bone">
              COMMON QUESTIONS
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'How long does a typical project take?',
                a: 'Timelines vary by project scope. A single artwork typically takes 2-3 weeks, while a full album package can take 4-6 weeks. Rush orders are available for an additional fee.'
              },
              {
                q: 'What file formats do you deliver?',
                a: 'All projects include print-ready files (300 DPI, CMYK) and web-optimized versions. Source files (PSD/AI) are available upon request for an additional fee.'
              },
              {
                q: 'How many revisions are included?',
                a: 'Revision rounds vary by package. The Single includes 2 rounds, The Album includes 4, and The Empire includes unlimited revisions.'
              },
              {
                q: 'Do you retain rights to the artwork?',
                a: 'Upon full payment, you receive full usage rights for the agreed-upon purposes. I retain the right to display the work in my portfolio unless otherwise negotiated.'
              },
              {
                q: 'What is your payment structure?',
                a: 'A 50% deposit is required to secure your spot in my schedule. The remaining 50% is due upon final delivery. Payment plans are available for larger projects.'
              }
            ].map((faq, index) => (
              <div key={index} className="deliverable-card border-b border-ink/50 pb-6">
                <h3 className="font-gothic text-xl text-bone mb-3">
                  {faq.q}
                </h3>
                <p className="text-ash text-sm leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-gothic text-4xl md:text-5xl text-bone mb-6">
            READY TO BEGIN?
          </h2>
          <p className="text-ash text-lg mb-8">
            Let's discuss your project. No commitment required for the initial consultation.
          </p>
          <button
            onClick={() => setCommissionOpen(true)}
            className="btn-sharp flex items-center justify-center gap-2 mx-auto"
          >
            Start a Project
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <Footer />
      <CommissionModal isOpen={commissionOpen} onClose={() => setCommissionOpen(false)} />
    </div>
  );
}
