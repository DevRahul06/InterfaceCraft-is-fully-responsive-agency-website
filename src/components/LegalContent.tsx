import { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { policyMeta, site, type PolicyKey } from "../data/site";

type PolicyState = { html: string; loading: boolean; live: boolean };

/** Loads the policy text the backend serves at GET /policies/:type, with a built-in fallback. */
export const usePolicy = (key: PolicyKey): PolicyState => {
  const meta = policyMeta[key];
  const [state, setState] = useState<PolicyState>({ html: meta.fallback, loading: true, live: false });

  useEffect(() => {
    const controller = new AbortController();
    setState({ html: meta.fallback, loading: true, live: false });

    fetch(`${site.apiUrl}/policies/${meta.apiType}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Policy request failed: ${response.status}`);
        return response.json() as Promise<{ data?: { content?: string } }>;
      })
      .then((json) => {
        const content = json.data?.content;
        if (!content) throw new Error("Policy response had no content");
        setState({ html: DOMPurify.sanitize(content), loading: false, live: true });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState({ html: meta.fallback, loading: false, live: false });
      });

    return () => controller.abort();
  }, [key, meta]);

  return state;
};
