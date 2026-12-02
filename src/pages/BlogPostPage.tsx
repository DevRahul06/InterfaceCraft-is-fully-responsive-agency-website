import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { posts, type Post } from "../data/blog";
import { site } from "../data/site";
import { JsonLd } from "../components/JsonLd";
import { Reveal } from "../components/Reveal";
import { DownloadSection } from "../components/DownloadSection";
import { formatDate } from "./BlogPage";

const PostView = ({ post }: { post: Post }) => {
  usePageMeta(post.title, post.description, `/blog/${post.slug}`);
  const structured = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.legalName },
    publisher: { "@type": "Organization", name: site.legalName },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd id="post" data={structured} />
      <article className="page-section narrow">
        <Reveal>
          <Link className="text-link back-link" to="/blog">
            <ArrowLeft size={15} /> All tips
          </Link>
          <span className="post-tag">{post.tag}</span>
          <h1 className="section-title post-title">{post.title}</h1>
          <p className="post-meta">
            {formatDate(post.date)} · {post.readMinutes} min read
          </p>
        </Reveal>
        <div className="prose">
          {post.blocks.map((block, index) => {
            if (block.type === "h2") return <h2 key={index}>{block.text}</h2>;
            if (block.type === "ul")
              return (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            return <p key={index}>{block.text}</p>;
          })}
        </div>
      </article>
      <DownloadSection />
    </>
  );
};

export const BlogPostPage = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/404" replace />;
  return <PostView key={post.slug} post={post} />;
};
