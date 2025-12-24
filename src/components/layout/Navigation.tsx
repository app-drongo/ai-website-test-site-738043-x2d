'use client';

import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'TestSite',
  homeLabel: 'Home',
  homeHref: '#hero',
  ctaText: 'Get Started',
  ctaHref: '#hero',
  mobileMenuLabel: 'Toggle menu',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <section
      id="navigation"
      className="bg-background text-foreground border-b border-border sticky top-0 z-50"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <div className="flex-shrink-0">
            <button
              onClick={() => handleNavClick(config.homeHref)}
              className="text-xl font-bold text-primary hover:text-primary/80 transition-colors"
              data-editable-href="homeHref"
              data-href={config.homeHref}
            >
              <span data-editable="brandName">{config.brandName}</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => handleNavClick(config.homeHref)}
                className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors rounded-md hover:bg-accent"
                data-editable-href="homeHref"
                data-href={config.homeHref}
              >
                <span data-editable="homeLabel">{config.homeLabel}</span>
              </button>
            </div>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              onClick={() => handleNavClick(config.ctaHref)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="text-foreground hover:text-primary hover:bg-accent"
              aria-label={config.mobileMenuLabel}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card">
              <button
                onClick={() => handleNavClick(config.homeHref)}
                className="text-card-foreground hover:text-primary hover:bg-accent block px-3 py-2 text-base font-medium w-full text-left rounded-md transition-colors"
                data-editable-href="homeHref"
                data-href={config.homeHref}
              >
                <span data-editable="homeLabel">{config.homeLabel}</span>
              </button>

              <div className="pt-4 pb-2">
                <Button
                  onClick={() => handleNavClick(config.ctaHref)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 w-full transition-colors"
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </section>
  );
}
