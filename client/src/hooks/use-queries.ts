import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type SubmitQueryInput, type QueryResponse, type FeedbackInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useSubmitQuery() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: SubmitQueryInput) => {
      const validated = api.queries.submit.input.parse(data);
      const res = await fetch(api.queries.submit.path, {
        method: api.queries.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.queries.submit.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to process query");
      }

      return api.queries.submit.responses[200].parse(await res.json());
    },
    onError: (error) => {
      toast({
        title: "Query Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useSubmitFeedback() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: FeedbackInput) => {
      const validated = api.feedback.submit.input.parse(data);
      const res = await fetch(api.feedback.submit.path, {
        method: api.feedback.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.feedback.submit.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to submit feedback");
      }

      return api.feedback.submit.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Feedback Received",
        description: "Thank you for contacting us.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
