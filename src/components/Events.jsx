import { Carousel, Card, Button } from 'antd';
import { CalendarOutlined, EnvironmentOutlined, UserOutlined } from '@ant-design/icons';

const { Meta } = Card;

export default function Events() {
  // Sample carousel images
  const carouselImages = [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=400&fit=crop',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&h=400&fit=crop',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=400&fit=crop',
    'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=1200&h=400&fit=crop'
  ];

  // Sample events data
  const events = [
    {
      id: 1,
      title: 'Renegades Rugby & Social - Health, Community and Sports',
      date: 'Tue, Nov 18 · 7:00 PM EST',
      organizer: 'Atlanta Renegades Rugby Football Club',
      image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Find a Co-Founder, Help or Join a Tech Startup',
      date: 'Thu, Nov 20 · 6:00 PM EST',
      organizer: 'Atlanta Startup CoFounders',
      image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Game Night | Spades, Beers & BBQ!',
      date: 'Fri, Nov 21 · 7:00 PM EST',
      organizer: 'Atlanta Social',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'ASoP Photo Club Meetup at Cam Kirk Studios',
      date: 'Thu, Dec 4 · 7:00 PM EST',
      organizer: 'Atlanta School of Photography Meetup',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      title: 'Joint Meetup: Technical Talks and Engineering Fireside Chat',
      date: 'Tue, Nov 18 · 6:30 PM EST',
      organizer: 'REFACTR.TECH',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      title: 'Meet & Greet | The Painted Pin',
      date: 'Sat, Nov 29 · 7:00 PM EST',
      organizer: 'Atlanta Social',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop'
    },
    {
      id: 7,
      title: "Cybersecurity n' Chill Networking Monthly Meetup",
      date: 'Tue, Nov 18 · 6:30 PM EST',
      organizer: 'BlackHack Society - Atlanta',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop'
    },
    {
      id: 8,
      title: '#TheSocialSide: Movie Night - Wicked For Good',
      date: 'Sat, Nov 22 · 8:30 PM EST',
      organizer: 'The Social Side | ATL Les/Bi Women',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div style={{ height: '100%', overflowY: 'auto', backgroundColor: '#f5f5f5' }}>
      {/* Hero Section with Carousel */}
      <div style={{ backgroundColor: 'white', padding: '40px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ 
              fontSize: '18px', 
              color: '#7c3aed', 
              fontWeight: '600', 
              marginBottom: '8px' 
            }}>
              Events in
            </h3>
            <h1 style={{ 
              fontSize: '48px', 
              fontWeight: '800', 
              color: '#111827', 
              marginBottom: '16px',
              margin: '0 0 16px 0'
            }}>
              Atlanta, Georgia
            </h1>
            <p style={{ 
              fontSize: '16px', 
              color: '#6b7280', 
              maxWidth: '600px',
              lineHeight: '1.6' 
            }}>
              Find events in Atlanta to connect with people who share your interests. 
              Whatever your interest, Meetup helps you connect with like-minded people.
            </p>
          </div>

          <Carousel 
            autoplay 
            style={{ borderRadius: '12px', overflow: 'hidden' }}
          >
            {carouselImages.map((img, index) => (
              <div key={index}>
                <div style={{
                  height: '400px',
                  backgroundImage: `url(${img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '12px'
                }} />
              </div>
            ))}
          </Carousel>
        </div>
      </div>

      {/* Events Grid Section */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '30px' 
        }}>
          <div>
            <h2 style={{ 
              fontSize: '32px', 
              fontWeight: '700', 
              color: '#111827',
              margin: '0 0 8px 0'
            }}>
              Events in Atlanta
            </h2>
            <p style={{ 
              fontSize: '16px', 
              color: '#6b7280',
              margin: 0
            }}>
              Browse the most popular activities in Atlanta
            </p>
          </div>
          <Button 
            type="link" 
            style={{ 
              fontSize: '16px', 
              color: '#7c3aed',
              fontWeight: '600'
            }}
          >
            See all
          </Button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px'
        }}>
          {events.map(event => (
            <Card
              key={event.id}
              hoverable
              cover={
                <img
                  alt={event.title}
                  src={event.image}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              }
              style={{ borderRadius: '12px', overflow: 'hidden' }}
            >
              <div style={{ marginBottom: '12px' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px',
                  color: '#6b7280',
                  fontSize: '14px',
                  marginBottom: '8px'
                }}>
                  <CalendarOutlined />
                  <span>{event.date}</span>
                </div>
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600',
                  color: '#111827',
                  margin: '0 0 8px 0',
                  lineHeight: '1.4'
                }}>
                  {event.title}
                </h3>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px',
                  color: '#6b7280',
                  fontSize: '14px'
                }}>
                  <UserOutlined />
                  <span>by {event.organizer}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}