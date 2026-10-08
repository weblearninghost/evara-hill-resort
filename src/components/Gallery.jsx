const galleryImages = [
  {
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=85',
    title: 'A stay surrounded by nature',
    category: 'The Resort',
    className: 'gallery-large',
  },
  {
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85',
    title: 'Comfort meets elegance',
    category: 'Rooms',
    className: 'gallery-small',
  },
  {
    image:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=85',
    title: 'Slow mornings',
    category: 'Views',
    className: 'gallery-small',
  },
  {
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85',
    title: 'Flavours worth sharing',
    category: 'Dining',
    className: 'gallery-wide',
  },
  {
    image:
      'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1000&q=85',
    title: 'Unwind by the water',
    category: 'Leisure',
    className: 'gallery-small',
  },
  {
    image:
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85',
    title: 'Where the hills begin',
    category: 'Nature',
    className: 'gallery-small',
  },
];

const Gallery = () => {
  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-heading">
        <div>
          <p className="section-eyebrow">A GLIMPSE OF EVARA</p>

          <h2>
            Moments made
            <em> memorable.</em>
          </h2>
        </div>

        <p className="gallery-intro">
          From peaceful mornings to relaxed evenings, discover the little
          moments that make a stay at Evara special.
        </p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((item) => (
          <article
            className={`gallery-item ${item.className}`}
            key={item.title}
          >
            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <div>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>

              <div className="gallery-arrow">↗</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
