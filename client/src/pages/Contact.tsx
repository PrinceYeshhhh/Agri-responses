import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSubmitFeedback } from "@/hooks/use-queries";
import { Loader2, Send, Mail } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const submitFeedback = useSubmitFeedback();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = (data: ContactForm) => {
    submitFeedback.mutate(data, {
      onSuccess: () => reset(),
    });
  };

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="container-custom max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-muted/20 rounded-3xl overflow-hidden border border-border">
          
          {/* Info Side */}
          <div className="bg-primary p-12 text-white flex flex-col justify-between">
            <div>
              <h1 className="text-4xl font-heading font-bold mb-6">Get in Touch</h1>
              <p className="text-primary-foreground/80 leading-relaxed mb-8">
                Have suggestions for improving our responses? Found a bug? 
                Or represent an institution wanting to contribute data?
                We'd love to hear from you.
              </p>
              
              <div className="space-y-6 mt-12">
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm text-primary-foreground/60">Email Us</p>
                    <p className="font-medium">contact@agriresponse.org</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-sm text-primary-foreground/40">
              Agri Response Project v1.0
            </div>
          </div>

          {/* Form Side */}
          <div className="p-12 bg-white">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Send Feedback</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Full Name</label>
                <input 
                  {...register("name")}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-destructive text-xs">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Message</label>
                <textarea 
                  {...register("message")}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  placeholder="How can we help you?"
                />
                {errors.message && <p className="text-destructive text-xs">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitFeedback.isPending}
                className="w-full px-6 py-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {submitFeedback.isPending ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
