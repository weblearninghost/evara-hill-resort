const experiences = [
  {
    number: '01',
    title: 'Nature & Views',
    description:
      'Wake up to peaceful landscapes, fresh mountain air, and beautiful views that invite you to slow down.',
    image:
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85',
  },
  {
    number: '02',
    title: 'Dining & Flavours',
    description:
      'Enjoy thoughtfully prepared meals and relaxed dining moments surrounded by the calm of nature.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85',
  },
  {
    number: '03',
    title: 'Pool & Leisure',
    description:
      'Take a refreshing break, unwind by the water, and enjoy carefree moments away from everyday life.',
    image:
      'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1200&q=85',
  },
  {
    number: '04',
    title: 'Family Moments',
    description:
      'Create meaningful memories together with spacious surroundings and experiences everyone can enjoy.',
    image:
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1200&q=85',
  },
];

const Experiences = () => {
  return (
    <section id="experiences" className="experiences-section">
      <div className="experiences-heading">
        <div>
          <p className="section-eyebrow">MORE THAN A STAY</p>

          <h2>
            Moments worth
            <em> remembering.</em>
          </h2>
        </div>

        <p className="experiences-intro">
          At Evara, your stay is about more than a room. Discover simple
          pleasures, beautiful surroundings, and experiences designed to make
          your getaway memorable.
        </p>
      </div>

      <div className="experiences-grid">
        {experiences.map((experience) => (
          <article className="experience-card" key={experience.number}>
            <img src={experience.image} alt={experience.title} />

            <div className="experience-overlay"></div>

            <div className="experience-number">{experience.number}</div>

            <div className="experience-content">
              <h3>{experience.title}</h3>

              <p>{experience.description}</p>

              <span className="experience-arrow">↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Experiences;
