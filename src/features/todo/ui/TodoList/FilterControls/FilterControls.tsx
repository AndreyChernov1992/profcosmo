'use client';

import { useQueryState } from '@/src/shared/lib/useQueryState';
import { Input } from '@/src/shared/ui/Input/Input';
import { Select, SelectOption } from '@/src/shared/ui/Select/Select';

import classes from './FilterControls.module.scss';

export const FilterControls = () => {
  const [search, setSearch] = useQueryState('search', '');
  const [status, setStatus] = useQueryState('status', 'all');
  const [sort, setSort] = useQueryState('sort', 'desc');

  const handleSearchChange = (value: string) => {
    setSearch(value || null);
  };

  const handleStatusChange = (value: string) => {
    setStatus(value);
  };

  const handleSortChange = (value: string) => {
    setSort(value);
  };

  const statusSelect: SelectOption[] = [
    { value: 'all', label: 'Все задачи' },
    { value: 'finished', label: 'Завершенные' },
    { value: 'unfinished', label: 'Активные' },
  ];

  const sortSelect: SelectOption[] = [
    { value: 'desc', label: 'Сначала новые' },
    { value: 'asc', label: 'Сначала старые' },
  ];

  return (
    <div className={classes.filters}>
      <Input
        placeholder="Поиск по названию тудушки..."
        value={search}
        onChange={handleSearchChange}
      />

      <Select
        options={statusSelect}
        value={status}
        onChange={handleStatusChange}
        className={classes.select}
      />

      <Select
        options={sortSelect}
        value={sort}
        onChange={handleSortChange}
        className={classes.select}
      />
    </div>
  );
};
