import { Navigate, useParams } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { policyMeta, type PolicyKey } from "../data/site";
import { usePolicy } from "../components/LegalContent";
import { SectionHeading } from "../components/SectionHeading";

const isPolicyKey = (value: string | undefined): value is PolicyKey => !!value && value in policyMeta;

const PolicyView = ({ policyKey }: { policyKey: PolicyKey }) => {
  const meta = policyMeta[policyKey];
  const { html, loading } = usePolicy(policyKey);
  usePageMeta(meta.title, `${meta.title} for Scuff Auto Service.`, `/legal/${policyKey}`);

  return (
    <section className="page-section narrow">
      <SectionHeading as="h1" eyebrow="Legal" title={meta.title} />
      <article
        className={`legal-body${loading ? " is-loading" : ""}`}
        aria-busy={loading}
        // Sanitised with DOMPurify in usePolicy; fallback text is static and trusted.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
};

export const LegalPage = () => {
  const { policy } = useParams();
  if (!isPolicyKey(policy)) return <Navigate to="/404" replace />;
  return <PolicyView key={policy} policyKey={policy} />;
};
