import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { posts } from "../data/blog";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { SpotlightCard } from "../components/ui/SpotlightCard";

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export const BlogPage = () => {
  usePageMeta("Car-care tips", "Short, practical car-care guides: curb rash, windshield chips, summer heat and how mobile repair works.", "/blog");
  return (
    <section className="page-section">
      <SectionHeading as="h1" eyebrow="Car-care tips" title="Know your *car*." lead="Short guides to keep your car looking and running its best." />
      <ul className="post-grid">
        {posts.map((post, index) => (
          <Reveal as="li" key={post.slug} delay={index * 0.07}>
            <Link to={`/blog/${post.slug}`} className="category-link">
              <SpotlightCard className="post-card">
                <span className="post-tag">{post.tag}</span>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
                <span className="category-from">
                  {formatDate(post.date)} · {post.readMinutes} min read <ArrowRight size={14} />
                </span>
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
};
