import { useFilters } from 'app/hooks/useFilters';
import React from 'react';
import styles from './SearchBar.module.css';

const SearchBar: React.FC = () => {
  const { search, setSearch } = useFilters();
  return (
    <div className="control">
      <input
        aria-label="Search products"
        placeholder="Search by product name..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className={styles.input}
      />
    </div>
  );
};

export default SearchBar;
