import homeImage from '../assets/home-image1.png';

export default function Home() {
  return (
    <div style={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      backgroundColor: 'white',
      overflow: 'auto'
    }}>
      {/* Header Section - Centered */}
      <div style={{ 
        width: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        justifyContent: 'center', 
        padding: '40px 16px 30px 16px'
      }}>
        <h1 style={{ 
          fontSize: '60px', 
          fontWeight: '800', 
          color: '#111827', 
          marginBottom: '16px', 
          textAlign: 'center',
          margin: '0 0 16px 0'
        }}>
          Explore
        </h1>
        <p style={{ 
          fontSize: '30px', 
          fontWeight: '700', 
          color: '#374151', 
          textAlign: 'center',
          margin: '0'
        }}>
          Find Your <span style={{ color: '#2563eb' }}>Spark</span>
        </p>
      </div>

      {/* Image Container with controlled size */}
      <div style={{ 
        width: '100%', 
        maxWidth: '1200px',
        padding: '0 16px', 
        marginBottom: '32px'
      }}>
        <img 
          src={homeImage}
          alt="Inspiration Gallery" 
          style={{ 
            width: '100%', 
            height: 'auto', 
            borderRadius: '8px', 
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' 
          }}
        />
      </div>
    </div>
  );
}