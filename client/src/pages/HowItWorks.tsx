import { motion } from "framer-motion";
import { MessageSquare, Server, BrainCircuit, FileText } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <MessageSquare className="h-8 w-8 text-white" />,
      title: "Query Submission",
      desc: "Farmers submit their questions in natural language via the simple interface.",
      color: "bg-blue-500"
    },
    {
      icon: <BrainCircuit className="h-8 w-8 text-white" />,
      title: "NLP Processing",
      desc: "Our model analyzes intent, extracts entities (crop, disease), and filters noise.",
      color: "bg-purple-500"
    },
    {
      icon: <Server className="h-8 w-8 text-white" />,
      title: "Knowledge Retrieval",
      desc: "The system scans thousands of expert-verified helpline records for similar cases.",
      color: "bg-amber-500"
    },
    {
      icon: <FileText className="h-8 w-8 text-white" />,
      title: "Response Generation",
      desc: "The most relevant solution is presented with a confidence score and context.",
      color: "bg-green-500"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Technical Methodology
          </h1>
          <p className="text-lg text-muted-foreground">
            Understanding the pipeline from user query to expert response. 
            Agri Response combines modern Information Retrieval with agricultural domain expertise.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 -translate-y-1/2 z-0 rounded-full" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="bg-white p-6 rounded-2xl border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center text-center relative">
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 bg-foreground text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                    {index + 1}
                  </div>

                  {/* Icon Circle */}
                  <div className={`${step.color} p-4 rounded-2xl shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {step.icon}
                  </div>

                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Details Box */}
        <div className="mt-24 max-w-4xl mx-auto bg-muted/20 rounded-3xl p-8 md:p-12 border border-border">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4 font-heading text-primary">Under the Hood</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  </div>
                  <p className="text-sm text-foreground/80">
                    <strong className="text-foreground">TF-IDF & Cosine Similarity:</strong> used for initial ranking of documents based on query keywords.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  </div>
                  <p className="text-sm text-foreground/80">
                    <strong className="text-foreground">Semantic Search:</strong> embeddings capture the meaning behind local agricultural terminology.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  </div>
                  <p className="text-sm text-foreground/80">
                    <strong className="text-foreground">Feedback Loop:</strong> user ratings continuously improve the relevance scoring algorithm.
                  </p>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl border border-border shadow-sm">
              <div className="font-mono text-xs text-muted-foreground space-y-2">
                <div className="flex justify-between border-b pb-2">
                  <span>Input:</span>
                  <span className="text-foreground">"whitefly on cotton"</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Entities:</span>
                  <span className="text-blue-600">[Pest: Whitefly, Crop: Cotton]</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                  <span>Search Space:</span>
                  <span className="text-purple-600">24,500 records</span>
                </div>
                <div className="flex justify-between pt-2 font-bold">
                  <span>Top Match:</span>
                  <span className="text-green-600">ID #8821 (94% Score)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
