import { Link, useLocation } from "wouter";
import { Leaf, Menu, X, Brain } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/query", label: "Ask Query" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/about", label: "About Project" },
    { href: "/faq", label: "FAQ" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
            <span className="font-heading font-bold text-xl text-primary tracking-tight">
              Agri Response
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer",
                  location === link.href 
                    ? "bg-primary/10 text-primary font-semibold" 
                    : "text-muted-foreground hover:text-primary hover:bg-gray-50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/nlp">
              <button
                type="button"
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border-2 cursor-pointer",
                  location === "/nlp"
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : "border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
                )}
              >
                <Brain className="h-4 w-4" />
                About NLP
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-muted-foreground hover:text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-border/50 animate-in slide-in-from-top-2">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "block px-3 py-3 rounded-md text-base font-medium cursor-pointer",
                  location === link.href 
                    ? "bg-primary/5 text-primary" 
                    : "text-muted-foreground hover:bg-gray-50 hover:text-primary"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/nlp" onClick={() => setIsOpen(false)}>
              <span
                className={cn(
                  "flex items-center gap-2 px-3 py-3 rounded-lg text-base font-medium cursor-pointer border-2 mt-2",
                  location === "/nlp"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-primary/50 text-primary hover:bg-primary/10"
                )}
              >
                <Brain className="h-4 w-4" />
                About NLP
              </span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
