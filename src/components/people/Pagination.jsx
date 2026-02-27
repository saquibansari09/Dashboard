import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Pagination = ({
  currentPage,
  totalItems,
  rowsPerPage,
  setRowsPerPage,
  setCurrentPage,
}) => {
  const totalPages = Math.ceil(totalItems / rowsPerPage);

  const startItem =
    totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const endItem = Math.min(currentPage * rowsPerPage, totalItems);

  return (
    <div className="flex items-center mt-8 text-sm text-gray-600">
      
      {/* 🔥 Left Side Everything */}
      <div className="flex items-center gap-4">

      

        {/* Rows per page */}
        <span className="text-sm font-semibold">Rows per page:</span>

        <select
          value={rowsPerPage}
          onChange={(e) => {
            setRowsPerPage(Number(e.target.value));
            setCurrentPage(1); // reset to page 1
          }}
          className="border rounded px-2 py-1 outline-none"
        >
          {[5, 10, 12, 25, 50, 100].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>

        {/* 1–12 of 100 */}
        <span>
          {startItem}–{endItem} of {totalItems}
        </span>
      </div>

      {/* Right side empty */}
        {/* Arrows */}
        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="p-2 rounded hover:bg-gray-200 disabled:opacity-40"
          >
            <FaChevronLeft />
          </button>

          <button
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="p-2 rounded hover:bg-gray-200 disabled:opacity-40"
          >
            <FaChevronRight />
          </button>
        </div>
      <div />
    </div>
  );
};

export default Pagination;