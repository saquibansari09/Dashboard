import { FaDownload, FaFilter, FaPlus, FaTh, FaBars } from "react-icons/fa";
import { FaSitemap } from "react-icons/fa6";

const ActionBar = () => {
  return (
    <div className="flex gap-3 items-center">

      {/* Download */}
      <button className="p-2 bg-gray-100 rounded-lg border-[0.2px] border-gray-300">
        <FaDownload />
      </button>

      {/* Filter */}
      <button className="p-2 bg-gray-100 rounded-lg border-[0.2px] border-gray-300">
        <FaFilter />
      </button>

      {/* Plus */}
      <button className="p-2 bg-[#3b342f] text-white rounded-lg border-[0.5px] border-gray-300">
        <FaPlus />
      </button>

      {/* Grouped Rounded Container */}
      <div className="flex rounded-xl overflow-hidden border-[0.2px] border-gray-300 bg-white">
        
        <button className="p-2 bg-[#3b342f] text-white">
          <FaTh />
        </button>

        <button className="p-2 hover:bg-gray-100">
          <FaBars />
        </button>

        <button className="p-2 hover:bg-gray-100">
          <FaSitemap />
        </button>

      </div>

    </div>
  );
};

export default ActionBar;