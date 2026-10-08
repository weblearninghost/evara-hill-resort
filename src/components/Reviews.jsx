const reviews = [
  {
    quote:
      'A beautiful place to slow down and spend quality time with family. The surroundings, hospitality, and peaceful atmosphere made our stay truly special.',
    name: 'Priya & Family',
    detail: 'Family Stay',
  },
  {
    quote:
      'The perfect escape from the city. Everything felt calm, comfortable, and thoughtfully planned.',
    name: 'Rahul M.',
    detail: 'Weekend Stay',
  },
  {
    quote:
      'Beautiful surroundings, warm hospitality, and a wonderfully relaxing experience. We would love to visit again.',
    name: 'Sneha K.',
    detail: 'Couple Stay',
  },
];

const Reviews = () => {
  return (
    <section className="reviews-section">
      <div className="reviews-container">
        <div className="reviews-heading">
          <p className="section-eyebrow">GUEST EXPERIENCES</p>

          <h2>
            Loved by guests,
            <em> remembered for longer.</em>
          </h2>
        </div>

        <div className="reviews-content">
          <div className="featured-review">
            <span className="quote-mark">“</span>

            <blockquote>{reviews[0].quote}</blockquote>

            <div className="review-author">
              <strong>{reviews[0].name}</strong>
              <span>{reviews[0].detail}</span>
            </div>
          </div>

          <div className="review-list">
            {reviews.slice(1).map((review) => (
              <article className="review-item" key={review.name}>
                <div className="review-stars">★★★★★</div>

                <p>“{review.quote}”</p>

                <div className="review-author">
                  <strong>{review.name}</strong>
                  <span>{review.detail}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="reviews-bottom">
          <span>YOUR NEXT MEMORY STARTS HERE</span>

          <a href="#booking">
            Plan your stay
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
