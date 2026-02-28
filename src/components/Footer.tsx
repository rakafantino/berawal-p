import { Link } from 'react-router-dom';
import { Instagram, Globe, ShoppingBag, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Home', path: '/' },
    { label: 'Manifesto', path: '/manifesto' },
    { label: 'Deliverables', path: '/deliverables' },
    { label: 'Archive', path: '/#archive' },
    { label: 'Contact', path: '/#contact' },
  ];

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Globe, label: 'Behance', href: '#' },
    { icon: ShoppingBag, label: 'Store', href: '#' },
  ];

  return (
    <footer className="bg-charcoal border-t border-ink">
      {/* Main Footer */}
      <div className="px-[5vw] lg:px-[6vw] py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="font-gothic text-3xl lg:text-4xl text-bone hover:text-crimson transition-colors block mb-4">
              VOID ARCHIVE
            </Link>
            <p className="text-ash text-sm leading-relaxed max-w-md mb-6">
              Dark illustrations for the underground. Album covers, merchandise, 
              and visual identities for heavy metal bands and extreme music projects.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 border border-ink flex items-center justify-center text-ash hover:text-crimson hover:border-crimson transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-bone text-sm hover:text-crimson transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-mono-label text-xs text-ash tracking-[0.18em] uppercase mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@voidarchive.studio"
                  className="text-bone text-sm hover:text-crimson transition-colors"
                >
                  hello@voidarchive.studio
                </a>
              </li>
              <li className="text-ash text-sm">
                Based in the dark hours
              </li>
              <li className="text-ash text-sm">
                Worldwide shipping
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-ink/30">
              <span className="font-mono-label text-[10px] text-ash tracking-[0.12em] uppercase block mb-2">
                Response Time
              </span>
              <span className="text-bone text-sm">2-3 business days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ink/50 px-[5vw] lg:px-[6vw] py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-mono-label text-[10px] text-ash tracking-[0.12em]">
            © {currentYear} VOID ARCHIVE. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <Link to="/" className="font-mono-label text-[10px] text-ash tracking-[0.12em] hover:text-bone transition-colors">
              Privacy Policy
            </Link>
            <Link to="/" className="font-mono-label text-[10px] text-ash tracking-[0.12em] hover:text-bone transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
