import { Link } from "wouter";
import { ArrowRight, CheckCircle, Brain, Database, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F9FBE7] to-white py-20 lg:py-32">
        <div className="absolute inset-0 z-0 opacity-10 pattern-grid-lg text-primary" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6 uppercase tracking-wider">
                <ShieldCheck className="h-3 w-3" />
                Research-Grade Agricultural Intelligence
              </div>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground leading-tight">
                Intelligent Answers for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Modern Agriculture
                </span>
              </h1>
            </motion.div>
            
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Leveraging advanced NLP to provide instant, expert-validated responses to your farming queries. Based on years of helpline data and agricultural research.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link href="/query">
                <button className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-xl shadow-primary/25 hover:shadow-2xl hover:bg-primary/90 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto">
                  Ask a Query Now
                  <ArrowRight className="h-5 w-5" />
                </button>
              </Link>
              <Link href="/about">
                <button className="px-8 py-4 rounded-xl bg-white text-foreground border border-border/50 font-semibold shadow-sm hover:bg-gray-50 transition-all duration-300 w-full sm:w-auto">
                  Learn About Project
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="h-8 w-8 text-primary" />}
              title="Smart Analysis"
              description="Uses advanced Natural Language Processing to understand context, crop types, and specific farming conditions."
            />
            <FeatureCard 
              icon={<Database className="h-8 w-8 text-accent" />}
              title="Expert Knowledge Base"
              description="Trained on thousands of expert responses from agricultural helplines and university extension services."
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-8 w-8 text-secondary" />}
              title="Verified Reliability"
              description="Responses are relevance-scored to ensure you get precise, actionable advice for your fields."
            />
          </div>
        </div>
      </section>

      {/* Detailed Info */}
      <section className="py-20 bg-muted/30 border-t border-border/30">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl font-bold font-heading">Bridging the Information Gap</h2>
              <p className="text-muted-foreground leading-relaxed">
                Farmers often face delays in getting expert advice. Agri Response eliminates the wait time by instantly retrieving the most relevant solution from a vast database of previously solved queries.
              </p>
              <ul className="space-y-4 pt-4">
                {[
                  "Instant disease diagnosis support",
                  "Fertilizer and pesticide recommendations",
                  "Weather-contextualized advice",
                  "Crop-specific cultivation practices"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="bg-green-100 p-1 rounded-full">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-foreground/80 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 relative">
              {/* Abstract visual representation instead of stock photo */}
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/10 border border-border/50 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10 text-center space-y-4">
                   <div className="text-6xl font-bold text-primary/20 select-none">Agri-NLP</div>
                   <div className="text-sm text-muted-foreground font-mono bg-white/50 backdrop-blur px-4 py-2 rounded-lg inline-block border border-primary/10">
                     Relevance Score: 98%
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-8 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="mb-6 p-3 bg-muted/50 rounded-xl inline-block">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
