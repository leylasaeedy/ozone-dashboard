import { useFilters } from 'app/hooks/useFilters';
import React from 'react';

interface Props {
  categories: string[];
}

const CategoryFilter: React.FC<Props> = ({ categories }) => {
  const { category, setCategory } = useFilters();
  return (
    <div className="control">
      <select
        value={category ?? ''}
        onChange={e => setCategory(e.target.value || null)}
      >
        <option value="">All categories</option>
        {categories.map(c => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
