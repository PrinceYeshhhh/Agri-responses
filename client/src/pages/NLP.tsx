import { Brain, Search, FileText, Layers, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const sections = [
  {
    icon: Brain,
    title: "NLP in this project",
    body: "Agri Response uses a simplified Natural Language Processing (NLP) approach to understand farmer queries. Instead of complex deep-learning models, we use keyword-based query understanding: your text is normalized (lowercased, trimmed) and matched against a set of domain-specific keywords. This makes the system interpretable and well-suited for a research or college project.",
  },
  {
    icon: Layers,
    title: "Pipeline: from query to response",
    body: "When you submit a query, (1) the backend receives your text, (2) it is preprocessed (normalization), (3) the system scans for crop and disease keywords (e.g. cotton, leaf curl, wheat, rust), (4) the best-matching rule in the knowledge base is selected, and (5) the corresponding advisory, crop context, and relevance score are returned. No external NLP APIs or large models are used in the current version.",
  },
  {
    icon: Search,
    title: "Keyword matching & domain",
    body: "The domain vocabulary includes crop names (cotton, wheat, rice, potato, tomato, chilli, maize, sugarcane, groundnut) and condition terms (leaf curl, rust, blast, blight, anthracnose, stem borer, red rot, fruit rot, tikka, etc.). Matching is done by checking whether these keywords appear in your query. The first matching rule in a fixed priority order determines the response, so the system is deterministic and easy to explain.",
  },
  {
    icon: FileText,
    title: "Knowledge base & retrieval",
    body: "The knowledge base is implemented as rules in the backend: each rule maps a set of keywords to an expert-style advisory, a crop context label, and a relevance score (e.g. 75–95%). Retrieval is the step that selects the best rule for your query. This design mirrors the idea of searching a corpus of helpline-style responses, and the architecture allows replacing or extending it with vector search or other retrieval models later.",
  },
  {
    icon: Sparkles,
    title: "Why this approach?",
    body: "Keyword-based NLP is lightweight, fast, and does not require GPU or large datasets. It is ideal for demos and for explaining to reviewers exactly how a query leads to a response. The project report can describe it as 'simplified NLP' or 'keyword-based query understanding,' and the same backend can later be extended with more advanced NLP or retrieval if needed.",
  },
];

export default function NLP() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border/50 bg-white/60 backdrop-blur-sm">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container-custom relative z-10 py-16 md:py-20">
          <motion.div
            className="max-w-3xl mx-auto text-center space-y-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
              <Brain className="h-3.5 w-3.5" />
              Natural Language Processing
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              NLP used in Agri Response
            </h1>
            <p className="text-muted-foreground text-lg">
              How we understand your query and retrieve the right advisory—keyword-based, interpretable, and built for this project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content cards */}
      <section className="container-custom py-12 md:py-16">
        <div className="max-w-3xl mx-auto space-y-6">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.article
                key={section.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-2xl border border-border/60 bg-white p-6 md:p-8 shadow-sm shadow-primary/5 hover:shadow-md hover:border-primary/20 transition-all duration-200"
              >
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="space-y-2">
                    <h2 className="font-heading text-xl font-bold text-foreground">
                      {section.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {section.body}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
