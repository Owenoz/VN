import { FEED_FILTERS } from '../../config/constants';
import './FeedFilters.css';

const FeedFilters = ({ activeFilter, onFilterChange }) => {
  const filters = [
    { key: FEED_FILTERS.FOR_YOU, label: 'For You' },
    { key: FEED_FILTERS.MY_VILLAGE, label: 'My Village' },
    { key: FEED_FILTERS.NEARBY, label: 'Nearby' },
    { key: FEED_FILTERS.ANNOUNCEMENTS, label: 'Announcements' }
  ];

  return (
    <div className="feed-filters">
      {filters.map(filter => (
        <button
          key={filter.key}
          className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.key)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default FeedFilters;
