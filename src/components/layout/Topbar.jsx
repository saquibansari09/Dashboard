import { FaClock, FaEdit } from "react-icons/fa";
import { FiBell } from "react-icons/fi";

const Topbar = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3 sm:gap-6">
      
      <h2 className="text-lg sm:text-xl font-semibold">People</h2>

      <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-sm sm:text-base font-semibold text-gray-600">

        {/* MST Circle */}
        <span className="px-3 py-1 rounded-full border-[0.1px] border-gray-300 text-xs sm:text-sm">
          MST
        </span>

        {/* Clock + Time + Edit Group */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border-[0.1px] border-gray-300">
          <FaClock className="text-gray-500" />
          <span>02:03:02</span>
          <FaEdit className="cursor-pointer hover:text-black transition text-gray-500" />
        </div>

        {/* Notification Bell (Different Style) */}
        <div className="p-2 rounded-full border-[0.2px] border-gray-300 cursor-pointer hover:bg-gray-100 transition">
          <FiBell />
        </div>

        {/* Profile Image */}
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt=""
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-[0.1px] border-gray-300"
        />
      </div>
    </div>
  );
};

export default Topbar;