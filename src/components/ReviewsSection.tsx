import { Star } from "lucide-react";
import { reviews } from "../data/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./ui/SpotlightCard";

const Stars = ({ value }: { value: number }) => (
  <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} size={15} fill={n <= Math.round(value) ? "currentColor" : "none"} />
    ))}
  </span>
);

/** Renders only when real reviews exist in data/content.ts. */
export const ReviewsSection = () => {
  if (reviews.length === 0) return null;
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  return (
    <section className="page-section" aria-labelledby="reviews-title">
      <SectionHeading
        eyebrow="Reviews"
        title="Loved by *drivers*."
        lead={`${average.toFixed(1)} average from ${reviews.length} review${reviews.length === 1 ? "" : "s"}.`}
      />
      <ul className="review-grid">
        {reviews.map((review, index) => (
          <Reveal as="li" key={`${review.name}-${index}`} delay={index * 0.07}>
            <SpotlightCard className="review-card">
              <Stars value={review.rating} />
              <blockquote>“{review.quote}”</blockquote>
              <footer>
                <strong>{review.name}</strong>
                <span>{review.service}</span>
              </footer>
            </SpotlightCard>
          </Reveal>
        ))}
      </ul>
    </section>
  );
};
