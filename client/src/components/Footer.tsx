import { Leaf, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border/50 pt-12 pb-8 mt-auto">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-1.5 rounded-md">
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              <span className="font-heading font-bold text-lg text-primary">
                Agri Response
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              Empowering agriculture through advanced Natural Language Processing. 
              Bridging the gap between farmers and expert agricultural knowledge using 
              state-of-the-art machine learning models on real helpline data.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Project</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href="/about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/how-it-works" className="hover:text-primary transition-colors">Methodology</a></li>
              <li><a href="/contact" className="hover:text-primary transition-colors">Feedback</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Research Paper</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Agricultural Research Institute</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>research@agriresponse.org</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 Agri Response Project. Academic Research License.</p>
          <p>Designed for Reliability & Precision.</p>
        </div>
      </div>
    </footer>
  );
}
