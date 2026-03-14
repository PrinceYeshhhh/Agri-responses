import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type SubmitQueryInput, type QueryResponse, type FeedbackInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useSubmitQuery() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: SubmitQueryInput) => {
      const validated = api.queries.submit.input.parse(data);
      let res: Response;
      try {
        res = await fetch(buildUrl(api.queries.submit.path), {
          method: api.queries.submit.method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(validated),
        });
      } catch (e) {
        throw new Error("Backend not reachable. No API was set or the server is not running. Start the backend on port 8001.");
      }

      if (!res.ok) {
        const text = await res.text();
        let errMsg = "Backend not reachable. No API was set or the server is not running.";
        try {
          const body = JSON.parse(text);
          if (body?.message) errMsg = body.message;
        } catch {
          if (text) errMsg = text.slice(0, 200);
        }
        if (res.status === 404) {
          try {
            const detail = JSON.parse(text);
            if (detail?.detail === "Not Found") {
              errMsg = "API route not found. Start the backend (port 8001) and, if needed, set VITE_API_URL=http://127.0.0.1:8001 in client .env";
            } else {
              errMsg = "Backend not reachable. No API was set or the server is not running. Start: cd backend && python -m uvicorn main:app --port 8001";
            }
          } catch {
            errMsg = "Backend not reachable. No API was set or the server is not running. Start: cd backend && python -m uvicorn main:app --port 8001";
          }
        } else if (res.status >= 502) {
          errMsg = "Backend not reachable. No API was set or the server is not running.";
        } else if (res.status >= 500) {
          errMsg = errMsg || "Server error. Check backend terminal for details.";
        } else if (res.status === 400) {
          try {
            const error = api.queries.submit.responses[400].parse(JSON.parse(text));
            if (error?.message) errMsg = error.message;
          } catch {}
        }
        throw new Error(errMsg);
      }

      const result = await res.json();
      if (!result || typeof result.responseText !== "string") {
        throw new Error("Invalid response from server (missing responseText).");
      }
      return result as QueryResponse;
    },
    onSuccess: () => {
      toast({
        title: "Answer received",
        description: "Scroll down to see the response.",
      });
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
      const res = await fetch(buildUrl(api.feedback.submit.path), {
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
