import ReactPaginateImport from "react-paginate";
import type { ComponentType } from "react";
import type { ReactPaginateProps } from "react-paginate";
import css from "./Pagination.module.css";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const ReactPaginate =
  typeof ReactPaginateImport === "function"
    ? ReactPaginateImport
    : (ReactPaginateImport as { default: ComponentType<ReactPaginateProps> })
        .default;

export const Pagination = ({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps) => {
  return (
    <ReactPaginate
      pageCount={totalPages}
      pageRangeDisplayed={3}
      marginPagesDisplayed={1}
      forcePage={currentPage - 1}
      onPageChange={(event) => onPageChange(event.selected + 1)}
      containerClassName={css.pagination}
      activeClassName={css.active}
      pageClassName={css.page}
      previousClassName={css.page}
      nextClassName={css.page}
      breakClassName={css.page}
      previousLabel="←"
      nextLabel="→"
    />
  );
};
