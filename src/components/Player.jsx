import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';

const Player = ({ 
  name = "Rio Ngumoha", 
  team = "Liverpool",
  nationality = "Anglais",
  jerseyNumber = 73,
  age = 17,
  imageUrl = "https://ichef.bbci.co.uk/ace/standard/2560/cpsprodpb/83f9/live/48548db0-02d0-11f1-bc28-e1d66422bd21.jpg",
}) => {
  
  const styles = {
    card: {
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      background: 'white',
      borderRadius: '1rem',
      overflow: 'hidden',
      boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
    },
    imageContainer: {
      position: 'relative',
      overflow: 'hidden',
      background: '#f0f0f0'
    },
    playerImage: {
      transition: 'transform 0.5s ease',
      height: '250px',
      objectFit: 'cover',
      width: '100%'
    },
    jerseyBadge: {
      position: 'absolute',
      top: '15px',
      right: '15px',
      zIndex: 10
    },
    cardBody: {
      textAlign: 'center',
      padding: '1.5rem'
    },
    playerName: {
      color: '#2d3748',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      position: 'relative',
      display: 'inline-block'
    },
    playerInfo: {
      background: '#f8f9fa',
      borderRadius: '12px',
      padding: '12px',
      margin: '15px 0'
    },
    infoItem: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '5px 10px',
      margin: '5px 0'
    },
    infoLabel: {
      fontWeight: 600,
      color: '#6c757d'
    },
    infoValue: {
      fontWeight: 700,
      color: '#2d3748'
    },
    teamButton: {
      width: '100%',
      borderRadius: '50px',
      padding: '10px',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      border: 'none',
      transition: 'all 0.3s ease'
    }
  };

  return (
    <Card 
      style={styles.card}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-10px)';
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
      }}
    >
      <div style={styles.imageContainer}>
        <Card.Img 
          variant="top" 
          src={imageUrl} 
          style={styles.playerImage}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        />
        <div style={styles.jerseyBadge}>
          <Badge bg="danger" pill className="fs-5 px-3 py-2">
            #{jerseyNumber}
          </Badge>
        </div>
      </div>
      
      <Card.Body style={styles.cardBody}>
        <Card.Title style={styles.playerName}>
          {name}
        </Card.Title>
        
        <div style={styles.playerInfo}>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>🌍 Nationalité</span>
            <span style={styles.infoValue}>{nationality}</span>
          </div>
          
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>🎂 Âge</span>
            <span style={styles.infoValue}>{age} ans</span>
          </div>
        </div>
        
        <Button 
          variant="primary" 
          style={styles.teamButton}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 5px 15px rgba(102,126,234,0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          ⚽ {team}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default Player;