import { range } from '@/utils/HelperFn';

interface Props {
  count?: number;
  page?: number;
  onPageChange: (index: number) => void;
}
const PaginatedList = ({ count = 5, page = 1, onPageChange }: Props) => {
  const pageList = range(1, count);

  return (
    <nav aria-label="Page navigation">
      <ul className="pagination">
        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
          <a
            className="page-link"
            href="#"
            onClick={e => {
              e.preventDefault();
              if (page > 1) onPageChange(page - 1);
            }}
          >
            Previous
          </a>
        </li>
        {pageList.map(p => (
          <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
            <a
              className="page-link"
              href="#"
              onClick={e => {
                e.preventDefault();
                onPageChange(p);
              }}
            >
              {p}
            </a>
          </li>
        ))}
        <li className={`page-item ${page === pageList.length ? 'disabled' : ''}`}>
          <a
            className="page-link"
            href="#"
            onClick={e => {
              e.preventDefault();
              if (page < pageList.length) onPageChange(page + 1);
            }}
          >
            Next
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default PaginatedList;
