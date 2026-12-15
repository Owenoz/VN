import { useState } from 'react';
import './Housing.css';

const Housing = () => {
  const [listings] = useState([
    {
      id: 1,
      type: 'For Rent',
      title: '2 Bedroom House',
      price: '300,000 UGX/month',
      location: 'Kibiri Center',
      bedrooms: 2,
      bathrooms: 1,
      description: 'Modern house with compound, water tank, and good security.',
      contact: '0756123456',
      landlord: 'Mukasa John'
    },
    {
      id: 2,
      type: 'For Sale',
      title: 'Land for Sale - 50x100ft',
      price: '25,000,000 UGX',
      location: 'Near Trading Center',
      description: 'Prime plot with land title, ready for construction.',
      contact: '0772987654',
      landlord: 'Nambi Sarah'
    },
    {
      id: 3,
      type: 'For Rent',
      title: 'Single Room',
      price: '80,000 UGX/month',
      location: 'Village Road',
      bedrooms: 1,
      bathrooms: 1,
      description: 'Self-contained room, suitable for single person or student.',
      contact: '0701234567',
      landlord: 'Kato David'
    }
  ]);

  return (
    <div className="housing-page">
      <div className="housing-header">
        <h1>Housing & Land</h1>
        <button className="btn-primary">
          <span className="icon">+</span>
          Post Listing
        </button>
      </div>

      <div className="housing-filters">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">For Rent</button>
        <button className="filter-btn">For Sale</button>
        <button className="filter-btn">Land</button>
      </div>

      <div className="housing-grid">
        {listings.map(listing => (
          <div key={listing.id} className="housing-card">
            <div className={`listing-type ${listing.type === 'For Rent' ? 'rent' : 'sale'}`}>
              {listing.type}
            </div>
            
            <h3 className="listing-title">{listing.title}</h3>
            <p className="listing-price">{listing.price}</p>
            
            <div className="listing-info">
              <div className="info-item">
                <span className="icon">📍</span>
                <span>{listing.location}</span>
              </div>
              
              {listing.bedrooms && (
                <div className="info-item">
                  <span className="icon">🛏️</span>
                  <span>{listing.bedrooms} Bed</span>
                </div>
              )}
              
              {listing.bathrooms && (
                <div className="info-item">
                  <span className="icon">🚿</span>
                  <span>{listing.bathrooms} Bath</span>
                </div>
              )}
            </div>

            <p className="listing-description">{listing.description}</p>

            <div className="listing-footer">
              <div className="landlord-info">
                <span className="icon">👤</span>
                <span>{listing.landlord}</span>
              </div>
              
              <a href={`tel:${listing.contact}`} className="btn-contact">
                📞 Contact
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Housing;
