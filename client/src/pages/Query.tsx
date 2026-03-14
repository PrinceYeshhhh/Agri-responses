import { useSubmitQuery } from "@/hooks/use-queries";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { QueryResponseWithContext } from "@shared/routes";
import { Loader2, Search, Leaf, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Schema for the form
const formSchema = z.object({
  queryText: z.string().min(3, "Please enter a valid query (min 3 chars)"),
});

type FormValues = z.infer<typeof formSchema>;

export default function QueryPage() {
  const submitQuery = useSubmitQuery();
  const result = submitQuery.data ?? null;

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormValues) => {
    submitQuery.mutate(data);
  };

  return (
    <div className="min-h-screen bg-muted/10 py-12 px-4">
      <div className="container-custom max-w-4xl">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-primary">
            Ask an Expert Query
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Describe your crop issue, disease symptoms, or cultivation question. 
            Our system will retrieve the most relevant expert advice.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl shadow-primary/5 border border-primary/10 overflow-hidden">
          <div className="p-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-20 h-2"></div>
          
          <div className="p-6 md:p-10">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground ml-1 uppercase tracking-wider">
                  Your Question
                </label>
                <div className="relative">
                  <textarea
                    {...register("queryText")}
                    placeholder="E.g., My cotton leaves are turning yellow and curling at the edges. What should I do?"
                    className="w-full min-h-[160px] p-6 rounded-xl border-2 border-muted bg-muted/10 text-lg placeholder:text-muted-foreground/50 focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none transition-all resize-y"
                  />
                  <div className="absolute bottom-4 right-4 text-muted-foreground/30 pointer-events-none">
                    <Leaf className="w-6 h-6" />
                  </div>
                </div>
                {errors.queryText && (
                  <p className="text-destructive text-sm flex items-center gap-1 mt-1 pl-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.queryText.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={submitQuery.isPending}
                  className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all flex items-center gap-2"
                >
                  {submitQuery.isPending ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Search className="h-5 w-5" />
                      Get Answer
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8 space-y-6"
            >
              <div className="bg-white rounded-2xl shadow-lg border border-border overflow-hidden">
                <div className="bg-primary/5 px-6 py-4 border-b border-primary/10 flex justify-between items-center flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="font-semibold text-primary">Analysis Complete</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 text-sm items-center">
                    {result.relevanceScore != null && (
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 font-medium border border-green-200">
                        {result.relevanceScore}% Relevance Match
                      </span>
                    )}
                    {result.cropContext && (
                      <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 font-medium border border-orange-200">
                        Context: {result.cropContext}
                      </span>
                    )}
                    {result.advisoryContext && (
                      <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-800 font-medium border border-sky-200">
                        Real-time: {result.advisoryContext.weather ?? "—"}, {result.advisoryContext.soilMoisture ?? "—"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-lg font-bold text-foreground mb-4">Recommended Solution:</h3>
                  <div className="prose prose-green max-w-none text-foreground/80 leading-relaxed bg-muted/10 p-6 rounded-xl border border-muted">
                    {(result.responseText || "")
                      .split("\n")
                      .filter((line) => line.trim())
                      .map((line, i) => (
                        <p key={i} className="mb-2 last:mb-0">{line}</p>
                      ))}
                    {!result.responseText && (
                      <p className="text-muted-foreground">No response text received.</p>
                    )}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-border flex justify-between items-center text-sm text-muted-foreground">
                    <span>Source: Agri-Helpline Database</span>
                    <span>ID: #{result.id}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
