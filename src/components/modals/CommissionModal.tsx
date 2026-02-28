import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { X, Send, CheckCircle, Calendar, DollarSign, Clock } from "lucide-react";

interface CommissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommissionModal({ isOpen, onClose }: CommissionModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    band: "",
    projectType: "",
    budget: "",
    timeline: "",
    description: "",
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.fromTo(contentRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", delay: 0.1 });
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClose = () => {
    gsap.to(contentRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.1,
      ease: "power2.in",
      onComplete: () => {
        onClose();
        setSubmitted(false);
      },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      handleClose();
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!isOpen) return null;

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[100] bg-void/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={handleClose}>
      <button onClick={handleClose} className="absolute top-4 md:top-6 right-4 md:right-6 text-bone hover:text-crimson transition-colors p-2">
        <X size={28} />
      </button>

      <div ref={contentRef} className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-charcoal border border-ink p-6 md:p-10" onClick={(e) => e.stopPropagation()}>
        {submitted ? (
          <div className="text-center py-12">
            <CheckCircle size={64} className="text-crimson mx-auto mb-6" />
            <h3 className="font-gothic text-3xl text-bone mb-4">Request Received</h3>
            <p className="text-ash">I'll be in touch within 2-3 business days.</p>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <span className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Commission Request</span>
              <h2 className="font-gothic text-3xl md:text-4xl text-bone">Initiate Contact</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Your Name *</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className="input-brutalist" placeholder="Full name" />
                </div>
                <div>
                  <label className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Email *</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className="input-brutalist" placeholder="your@email.com" />
                </div>
              </div>

              <div>
                <label className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Band / Project Name</label>
                <input type="text" name="band" value={formData.band} onChange={handleChange} className="input-brutalist" placeholder="Band or project name" />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Project Type *</label>
                  <select name="projectType" required value={formData.projectType} onChange={handleChange} className="input-brutalist bg-transparent">
                    <option value="" className="bg-charcoal">
                      Select type
                    </option>
                    <option value="album" className="bg-charcoal">
                      Album Cover
                    </option>
                    <option value="single" className="bg-charcoal">
                      Single Artwork
                    </option>
                    <option value="merch" className="bg-charcoal">
                      Merch Design
                    </option>
                    <option value="poster" className="bg-charcoal">
                      Tour Poster
                    </option>
                    <option value="logo" className="bg-charcoal">
                      Logo Design
                    </option>
                    <option value="full" className="bg-charcoal">
                      Full Visual Identity
                    </option>
                    <option value="other" className="bg-charcoal">
                      Other
                    </option>
                  </select>
                </div>
                <div>
                  <label className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Budget Range</label>
                  <select name="budget" value={formData.budget} onChange={handleChange} className="input-brutalist bg-transparent">
                    <option value="" className="bg-charcoal">
                      Select range
                    </option>
                    <option value="500-1000" className="bg-charcoal">
                      $500 - $1,000
                    </option>
                    <option value="1000-2500" className="bg-charcoal">
                      $1,000 - $2,500
                    </option>
                    <option value="2500-5000" className="bg-charcoal">
                      $2,500 - $5,000
                    </option>
                    <option value="5000+" className="bg-charcoal">
                      $5,000+
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Timeline</label>
                <input type="text" name="timeline" value={formData.timeline} onChange={handleChange} className="input-brutalist" placeholder="e.g., 3 months, ASAP, flexible" />
              </div>

              <div>
                <label className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase block mb-2">Project Description *</label>
                <textarea
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  className="input-brutalist resize-none"
                  placeholder="Describe your vision, references, style preferences, and any specific requirements..."
                />
              </div>

              <button type="submit" className="btn-sharp w-full flex items-center justify-center gap-2">
                <Send size={16} />
                Submit Request
              </button>
            </form>

            {/* Info Cards */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-ink/30">
              <div className="text-center">
                <Clock size={20} className="text-crimson mx-auto mb-2" />
                <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase block">Response</span>
                <span className="text-bone text-sm">2-3 days</span>
              </div>
              <div className="text-center">
                <Calendar size={20} className="text-crimson mx-auto mb-2" />
                <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase block">Turnaround</span>
                <span className="text-bone text-sm">2-6 weeks</span>
              </div>
              <div className="text-center">
                <DollarSign size={20} className="text-crimson mx-auto mb-2" />
                <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase block">Deposit</span>
                <span className="text-bone text-sm">50% upfront</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
