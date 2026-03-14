import { HelpCircle, Leaf, Brain, Database, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    id: "what-is",
    q: "What is Agri Response?",
    a: "Agri Response is a real-time agricultural query–response system designed to assist farmers nationwide. You type a question about crops, pests, or diseases, and the system retrieves the most relevant expert-style advice from a domain-specific knowledge base—no need to wait for a helpline or extension officer.",
    icon: Leaf,
  },
  {
    id: "how-understand",
    q: "How does the system understand my query?",
    a: "The backend uses Natural Language Processing (NLP) to interpret your question. In this version we use a simplified, keyword-based approach: your text is normalized (e.g. lowercase) and matched against domain keywords such as crop names (cotton, wheat, rice, maize) and disease terms (leaf curl, rust, blast, blight). This identifies the intent and crop context so the right advisory can be retrieved.",
    icon: Brain,
  },
  {
    id: "what-nlp",
    q: "What kind of NLP is used?",
    a: "We use keyword-based query understanding—a light-weight, interpretable form of NLP. The system does not use large language models or deep learning in the current version; instead it relies on domain-specific keyword matching. This makes the behaviour easy to explain and suitable for a research or college project, while the architecture allows upgrading to more advanced NLP or retrieval models later.",
    icon: Sparkles,
  },
  {
    id: "where-answers",
    q: "Where do the answers come from?",
    a: "Answers are retrieved from a domain-specific knowledge base built from expert-style agricultural advisories. Each entry maps a set of keywords (crop and disease) to an advisory text, crop context, and a relevance score. The content is designed to resemble the kind of advice you would get from agricultural helplines or extension services.",
    icon: Database,
  },
  {
    id: "crops-supported",
    q: "What crops and topics are supported?",
    a: "The system supports multiple crops relevant to Indian agriculture: Cotton (e.g. leaf curl), Wheat (e.g. rust), Rice (e.g. blast), Potato (blight), Tomato (blight, fruit rot), Chilli (anthracnose, general), Maize (stem borer, general), Sugarcane (red rot), and Groundnut (leaf spot, tikka). For queries that don’t match a specific crop, a general agricultural advisory is returned.",
    icon: Leaf,
  },
  {
    id: "relevance-score",
    q: "What is the relevance score?",
    a: "The relevance score (e.g. 75%–95%) indicates how well the retrieved response matches your query. Higher scores mean a closer match to the crop and condition you described. It helps you gauge how specific the advice is to your situation.",
    icon: HelpCircle,
  },
  {
    id: "real-time",
    q: "What is the 'Real-time' badge in the response?",
    a: "The Real-time badge shows a placeholder for advisory context such as weather and soil moisture. The current version uses mock values to demonstrate that the system is designed to incorporate real-time data; actual integration with weather or soil APIs can be added in future versions.",
    icon: Sparkles,
  },
];

export default function FAQ() {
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
              <HelpCircle className="h-3.5 w-3.5" />
              Frequently Asked Questions
            </div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              About the Project & NLP
            </h1>
            <p className="text-muted-foreground text-lg">
              How Agri Response works, the NLP behind it, and what you can expect from the system.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="container-custom py-12 md:py-16">
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => {
              const Icon = faq.icon;
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <AccordionItem
                    value={faq.id}
                    className="rounded-2xl border border-border/60 bg-white shadow-sm shadow-primary/5 overflow-hidden transition-all duration-200 hover:shadow-md hover:border-primary/20 hover:shadow-primary/5"
                  >
                    <AccordionTrigger className="px-6 py-5 text-left hover:no-underline hover:bg-primary/5 [&[data-state=open]]:bg-primary/5 group">
                      <span className="flex items-center gap-3 font-semibold text-foreground">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground transition-colors">
                          <Icon className="h-4 w-4" />
                        </span>
                        {faq.q}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-5 pt-0">
                      <div className="pl-12 text-muted-foreground leading-relaxed border-l-2 border-primary/20 py-1">
                        {faq.a}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              );
            })}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
