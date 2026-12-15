// components/CategoryFilter.jsx
// Reusable category filter buttons used to filter gigs and requirements by skill category.

import { CATEGORIES } from '../services/api';

const CategoryFilter = ({ selectedCategory, onSelect }) => {
  return (
    <div className="filter-pills">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onSelect(category)}
          className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
