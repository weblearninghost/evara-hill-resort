import room1 from '../assets/images/rooms/room-view1.jpeg';
import room2 from '../assets/images/rooms/room-view2.jpeg';
import room3 from '../assets/images/rooms/room-view3.jpeg';

const rooms = [
  {
    name: 'Comfort in Every Corner',
    description:
      'A beautifully designed room offering comfort, warmth, and peaceful surroundings.',
    image: room1,
    //'../assets/images/rooms/room-view1.jpeg',
    //'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
    tag: 'Comfort',
  },
  {
    name: 'Rest. Relax. Repeat.',
    description:
      'An elevated stay with spacious interiors, refined details, and beautiful views.',
    image: room2,
    //'../src/assets/images/rooms/room-view2.jpeg',
    //'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    tag: 'Premium',
  },
  {
    name: 'Family Suite',
    description:
      'A spacious retreat created for families and groups to relax and spend time together.',
    image: room3,
    //'../src/assets/images/rooms/room-view3.jpeg',
    //'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=85',
    tag: 'Family',
  },
];

const Rooms = () => {
  return (
    <section id="rooms" className="rooms-section">
      <div className="rooms-heading">
        <div>
          <p className="section-eyebrow">STAY WITH US</p>

          <h2>
            Rooms designed for
            <em> relaxation.</em>
          </h2>
        </div>

        <p className="rooms-description">
          Comfortable spaces, beautiful surroundings, and everything you need
          for a memorable stay.
        </p>
      </div>

      <div className="rooms-grid">
        {rooms.map((room) => (
          <article className="room-card" key={room.name}>
            <div className="room-image">
              <img src={room.image} alt={room.name} />

              <span className="room-tag">{room.tag}</span>

              <div className="room-overlay">
                <span>View Room</span>
                <span className="room-arrow">↗</span>
              </div>
            </div>

            <div className="room-info">
              <h3>{room.name}</h3>

              <p>{room.description}</p>

              <a href="#booking" className="room-link">
                Explore room <span>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Rooms;
