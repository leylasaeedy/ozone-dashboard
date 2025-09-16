import { SortOrder, useFilters } from 'app/hooks/useFilters';
import React from 'react';

const SortSelect: React.FC = () => {
  const { sort, setSort } = useFilters();
  const onChange = (v: string) => setSort(v === '' ? null : (v as SortOrder));
  return (
    <div className="control">
      <select value={sort ?? ''} onChange={e => onChange(e.target.value)}>
        <option value="">Sort</option>
        <option value="price_asc">Price: Low → High</option>
        <option value="price_desc">Price: High → Low</option>
      </select>
    </div>
  );
};

export default SortSelect;
