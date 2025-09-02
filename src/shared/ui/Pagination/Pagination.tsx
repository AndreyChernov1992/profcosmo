'use client';

import { Button } from '@/src/shared/ui/Button/Button';

import { useQueryState } from '../../lib/useQueryState';
import classes from './Pagination.module.scss';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export const Pagination = ({ currentPage, totalPages }: PaginationProps) => {
  const [, setPage] = useQueryState('page', '1');

  if (totalPages <= 1) return <></>;

  return (
    <div className={classes.pagination}>
      <Button
        variant="secondary"
        disabled={currentPage === 1}
        onClick={() => setPage((currentPage - 1).toString())}
      >
        Назад
      </Button>

      <span className={classes.pageInfo}>
        Страница {currentPage} из {totalPages}
      </span>

      <Button
        variant="secondary"
        disabled={currentPage === totalPages}
        onClick={() => setPage((currentPage + 1).toString())}
      >
        Вперед
      </Button>
    </div>
  );
};
