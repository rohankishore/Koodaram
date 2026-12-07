import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  IoFilmOutline,
  IoLocationSharp,
  IoSearch,
  IoClose,
  IoArrowForward,
  IoArrowBack,
  IoSparkles,
  IoWifi,
  IoRestaurant,
  IoVideocam,
  IoWater,
  IoSnow,
  IoCar,
  IoShieldCheckmark,
  IoAddCircleOutline,
} from 'react-icons/io5';
import SpotlightCard from '../component/SpotlightCard';
import {
  fetchAllHostels,
  getHostelImageUrl,
  isIffkHostel,
} from '../utils/hostelService';
import './Iffk.css';

const FALLBACK_IMAGE =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Cdefs%3E%3ClinearGradient id="g" x1="0" y1="0" x2="1" y2="1"%3E%3Cstop offset="0%25" stop-color="%231a1d24"/%3E%3Cstop offset="100%25" stop-color="%23111318"/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill="url(%23g)" width="400" height="300"/%3E%3Ctext fill="%23777" font-family="sans-serif" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="16"%3ENo Photo Available%3C/text%3E%3C/svg%3E';

const getAmenityIcon = (amenity) => {
  const norm = amenity.toLowerCase();
  if (norm.includes('wifi') || norm.includes('wi-fi')) return <IoWifi />;
  if (norm.includes('food') || norm.includes('mess') || norm.includes('lunch') || norm.includes('dinner') || norm.includes('homely')) return <IoRestaurant />;
  if (norm.includes('cctv') || norm.includes('security')) return <IoVideocam />;
  if (norm.includes('water')) return <IoWater />;
  if (norm.includes('bathroom') || norm.includes('toilet') || norm.includes('attached')) return <IoShieldCheckmark />;
  if (norm.includes('ac') || norm.includes('cooler') || norm.includes('air cond')) return <IoSnow />;
  if (norm.includes('parking') || norm.includes('garage')) return <IoCar />;
  return <IoSparkles />;
};

const getRatingBorderClass = (rating) => {
  if (!rating || rating === 0) return 'rating-border-yellow';
  if (rating > 4) return 'rating-border-green';
  if (rating >= 3) return 'rating-border-yellow';
  return 'rating-border-red';
};

function Iffk() {
  const [iffkHostels, setIffkHostels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    let active = true;
    fetchAllHostels()
      .then((all) => {
        if (!active) return;
        setIffkHostels(all.filter(isIffkHostel));
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Unable to load IFFK accommodations.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredHostels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = iffkHostels.filter((hostel) => {
      const matchesQuery =
        !q ||
        hostel.name?.toLowerCase().includes(q) ||
        hostel.location?.toLowerCase().includes(q) ||
        hostel.amenities?.some((a) => a.toLowerCase().includes(q));

      const matchesGender =
        !genderFilter ||
        hostel.gender?.toLowerCase() === genderFilter.toLowerCase();

      const priceNum = parseInt(hostel.price, 10);
      const matchesPrice =
        !maxPrice || (!Number.isNaN(priceNum) && priceNum <= parseInt(maxPrice, 10));

      return matchesQuery && matchesGender && matchesPrice;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => (parseInt(a.price, 10) || 999999) - (parseInt(b.price, 10) || 999999));
    }
    if (sortBy === 'rating-desc') {
      return [...list].sort((a, b) => (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0));
    }
    return list;
  }, [iffkHostels, searchQuery, genderFilter, maxPrice, sortBy]);

  const hasActiveFilters = Boolean(searchQuery || genderFilter || maxPrice || sortBy !== 'default');

  const clearFilters = () => {
    setSearchQuery('');
    setGenderFilter('');
    setMaxPrice('');
    setSortBy('default');
  };

  return (
    <div className="iffk-page">
      <div className="iffk-container">
        <div className="iffk-top-nav">
          <Link to="/" className="iffk-back-link">
            <IoArrowBack size={16} /> Back to Home
          </Link>
          <span className="iffk-budget-pill">Budget Friendly • Zero Brokerage</span>
        </div>

        <header className="iffk-hero">
          <div className="iffk-badge">
            <IoFilmOutline size={16} />
            <span>IFFK • THIRUVANANTHAPURAM</span>
          </div>
          <h1>Accomodations for IFFK</h1>
          <p>
            Verified, budget-friendly hostels and stays curated for International Film Festival of Kerala delegates and visitors. Contact owners directly with zero middlemen.
          </p>
          {!loading && (
            <div className="iffk-stats-row">
              <span className="iffk-stat-chip">
                {iffkHostels.length} {iffkHostels.length === 1 ? 'stay' : 'stays'} listed
              </span>
              <span className="iffk-stat-chip">Tag: iffk</span>
            </div>
          )}
        </header>

        <div className="iffk-toolbar">
          <div className="iffk-search-box">
            <IoSearch className="iffk-search-icon" size={18} />
            <input
              type="text"
              placeholder="Search by stay name, area (e.g. Vazhuthacaud, Thampanoor), or facility..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="iffk-clear-input"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <IoClose size={16} />
              </button>
            )}
          </div>

          <div className="iffk-filter-controls">
            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              aria-label="Filter by gender"
            >
              <option value="">All Genders</option>
              <option value="male">Male Only</option>
              <option value="female">Female Only</option>
              <option value="unisex">Unisex</option>
            </select>

            <input
              type="number"
              placeholder="Max ₹"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              aria-label="Maximum price"
              className="iffk-price-input"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort stays"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="rating-desc">Rating: High to Low</option>
            </select>

            {hasActiveFilters && (
              <button type="button" className="iffk-reset-btn" onClick={clearFilters}>
                Reset
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="iffk-state-box">
            <div className="iffk-loader" />
            <p>Loading IFFK accommodations...</p>
          </div>
        ) : error ? (
          <div className="iffk-state-box">
            <p className="iffk-error-text">{error}</p>
            <Link to="/browse" className="iffk-secondary-btn">
              Browse All Hostels
            </Link>
          </div>
        ) : filteredHostels.length === 0 ? (
          <div className="iffk-empty-state">
            <div className="iffk-empty-icon">
              <IoFilmOutline size={36} />
            </div>
            <h2>
              {iffkHostels.length === 0
                ? 'IFFK Budget Stays Coming Soon'
                : 'No stays match your filters'}
            </h2>
            <p>
              {iffkHostels.length === 0
                ? 'Listings tagged with college "iffk" will appear here automatically. Have a budget hostel or room near IFFK venues?'
                : 'Try clearing your search or adjusting the price and gender filters.'}
            </p>
            <div className="iffk-empty-actions">
              {hasActiveFilters ? (
                <button type="button" className="iffk-primary-btn" onClick={clearFilters}>
                  Clear Filters
                </button>
              ) : (
                <Link to="/list-hostel" className="iffk-primary-btn">
                  <IoAddCircleOutline size={18} /> List an IFFK Stay
                </Link>
              )}
              <Link to="/browse" className="iffk-secondary-btn">
                Browse All Kerala Hostels
              </Link>
            </div>
          </div>
        ) : (
          <section className="iffk-grid">
            {filteredHostels.map((hostel) => {
              const gender = hostel.gender?.toLowerCase() || 'unisex';
              const rating = parseFloat(hostel.rating) || 0;
              const amenities = hostel.amenities || [];
              const visibleAmenities = amenities.slice(0, 4);
              const extraAmenities = amenities.length - 4;

              return (
                <SpotlightCard
                  key={hostel.id}
                  className={`hostel-card ${getRatingBorderClass(rating)}`}
                  spotlightColor="rgba(255, 215, 0, 0.12)"
                >
                  <div className="hostel-card-image-wrapper">
                    <div className="card-rating-badge">
                      <span className="rating-val">
                        ★ {rating > 0 ? rating.toFixed(1) : 'N/A'}
                      </span>
                    </div>
                    <img
                      src={getHostelImageUrl(
                        hostel.folderName,
                        (hostel.images && hostel.images[0]) || '1.jpg'
                      )}
                      alt={hostel.name}
                      className="card-image"
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                  </div>

                  <div className="hostel-card-content">
                    <h3>{hostel.name}</h3>

                    <div className="gender-badge-row">
                      <span className={`gender-badge ${gender}`}>
                        {gender === 'female'
                          ? 'FEMALE ONLY'
                          : gender === 'male'
                          ? 'MALE ONLY'
                          : 'UNISEX'}
                      </span>
                      <span className="iffk-card-tag">IFFK • Budget</span>
                    </div>

                    <div className="card-location">
                      <IoLocationSharp className="card-loc-icon" /> {hostel.location}
                    </div>

                    {amenities.length > 0 && (
                      <div className="card-amenities-row">
                        {visibleAmenities.map((amenity, idx) => (
                          <div key={idx} className="card-amenity-tag">
                            <span className="card-amenity-icon-circle">
                              {getAmenityIcon(amenity)}
                            </span>
                            <span className="card-amenity-text">{amenity}</span>
                          </div>
                        ))}
                        {extraAmenities > 0 && (
                          <div className="card-amenity-tag-extra">+{extraAmenities}</div>
                        )}
                      </div>
                    )}

                    <div className="card-key-badges">
                      {hostel.curfew && (
                        <span className="key-badge curfew-badge">
                          Curfew: <strong className="val-green">{hostel.curfew}</strong>
                        </span>
                      )}
                      {hostel.bathroom && (
                        <span className="key-badge bathroom-badge">
                          Bathroom: <strong className="val-gold">{hostel.bathroom}</strong>
                        </span>
                      )}
                    </div>

                    <div className="card-divider" />

                    <div className="card-footer-row">
                      <div className="card-price-container">
                        <p className="card-price-val">
                          {hostel.price ? `₹${hostel.price}` : 'Price N/A'}
                          {hostel.price && <span>/month</span>}
                        </p>
                        {hostel.advance && (
                          <p className="card-price-advance">Advance: ₹{hostel.advance}</p>
                        )}
                      </div>

                      <Link to={`/hostel/${hostel.folderName}`} className="card-view-btn">
                        View Details <IoArrowForward className="btn-arrow" />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}

export default Iffk;
