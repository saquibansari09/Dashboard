import { FaSearch } from "react-icons/fa";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full w-96 border-[0.1px] border-gray-300">
      <FaSearch className="text-gray-400" />
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by Employee Name or Number"
        className="bg-transparent outline-none ml-3 w-full text-sm"
      />
    </div>
  );
};

export default SearchBar;