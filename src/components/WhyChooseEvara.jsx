const highlights = [
  {
    number: '01',
    title: 'Surrounded by Nature',
    description:
      'Wake up to peaceful landscapes, fresh air, and the calming beauty of the hills.',
  },
  {
    number: '02',
    title: 'Thoughtful Hospitality',
    description:
      'Warm, attentive service that makes every guest feel comfortable, welcomed, and cared for.',
  },
  {
    number: '03',
    title: 'Comfortable Stays',
    description:
      'Beautifully designed spaces that combine modern comfort with the warmth of a relaxing retreat.',
  },
  {
    number: '04',
    title: 'Perfect for Families',
    description:
      'Spacious surroundings and memorable experiences designed for families, friends, and loved ones.',
  },
];

const WhyChooseEvara = () => {
  return (
    <section id="why-evara" className="why-section">
      <div className="why-container">
        <div className="why-heading">
          <p className="section-eyebrow">WHY EVARA</p>

          <h2>
            A place to
            <em> simply be.</em>
          </h2>

          <p>
            Whether you're planning a family getaway, a quiet weekend, or a
            celebration with loved ones, Evara brings together everything you
            need for a memorable escape.
          </p>
        </div>

        <div className="why-highlights">
          {highlights.map((item) => (
            <article className="why-item" key={item.number}>
              <span className="why-number">{item.number}</span>

              <div className="why-content">
                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>

              <span className="why-arrow">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseEvara;
