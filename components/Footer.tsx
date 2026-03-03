'use client';

import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onCtaClick: () => void;
}

export default function Footer({ onCtaClick }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-white py-12 md:py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-white/10 bg-white flex items-center justify-center flex-shrink-0 overflow-hidden">
                <img
                  src="/ridgeway-logo.webp"
                  alt="Ridgeway Mechanical Plumbing"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-black leading-none">Ridgeway Mechanical</h3>
                <p className="text-blue-400 text-xs font-bold tracking-wide">Plumbing</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Trusted Atlanta plumber since 1985. Top 1% nationally with a 95%+ quality score. Free estimates always.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {['Services', 'Testimonials', 'FAQ', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Service Hours */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Business Hours</h4>
            <div className="text-gray-400 text-sm space-y-1">
              <p>Mon – Thu: 7:00 AM – 6:00 PM</p>
              <p>Fri – Sat: 7:00 AM – 5:00 PM</p>
              <p>Sun: 9:00 AM – 5:00 PM</p>
              <p className="text-blue-400 font-semibold">24-Hour Emergency Service</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Contact</h4>
            <div className="space-y-2">
              <a
                href="tel:+17703544594"
                className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>(770) 354-4594</span>
              </a>
              <a
                href="mailto:info@ridgewaymechanicalplumbing.com"
                className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm break-all"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@ridgewaymechanicalplumbing.com</span>
              </a>
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Atlanta, GA</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 Ridgeway Mechanical Plumbing. All rights reserved. Atlanta, GA.
          </p>
          <Button
            onClick={onCtaClick}
            className="cta-button px-6 py-2 rounded-lg font-semibold"
          >
            Call Now
          </Button>
        </div>
      </div>
    </footer>
  );
}
