import { useState } from "react";
import {
  FaHome,
  FaUser,
  FaUsers,
  FaBriefcase,
  FaProjectDiagram,
  FaUserPlus,
  FaChartBar,
  FaCog,
  FaAngleDoubleLeft,
  FaChevronRight,
} from "react-icons/fa";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [active, setActive] = useState("People");
  const [openMenu, setOpenMenu] = useState(null);

  const toggleSubMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div
      className={`flex flex-col justify-between bg-[#3b342f] text-white transition-all duration-300 rounded-3xl overflow-hidden shadow
      ${isOpen ? "w-64" : "w-20"} p-4`}
    >
      {/* Header */}
      <div>
        <div className="flex justify-between items-center mb-8">
          {isOpen && <h1 className="text-2xl font-bold">CORE</h1>}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg hover:bg-white hover:text-black transition"
          >
            <FaAngleDoubleLeft
              className={`transition-transform duration-300 ${
                !isOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* Menu */}
        <ul className="space-y-4 mt-6">
          <MenuItem icon={<FaHome />} text="Home" {...{ isOpen, active, setActive }} />

          <MenuItem
            icon={<FaUser />}
            text="My Info"
            hasArrow
            isSubOpen={openMenu === "My Info"}
            toggleSubMenu={toggleSubMenu}
            {...{ isOpen, active, setActive }}
          >
            <SubItem text="Profile" />
            <SubItem text="Documents" />
          </MenuItem>

          <MenuItem icon={<FaUsers />} text="People" {...{ isOpen, active, setActive }} />

          <MenuItem
            icon={<FaBriefcase />}
            text="Team Management"
            hasArrow
            isSubOpen={openMenu === "Team Management"}
            toggleSubMenu={toggleSubMenu}
            {...{ isOpen, active, setActive }}
          >
            <SubItem text="Teams" />
            <SubItem text="Roles" />
          </MenuItem>

          <MenuItem
            icon={<FaProjectDiagram />}
            text="Project Setup"
            hasArrow
            isSubOpen={openMenu === "Project Setup"}
            toggleSubMenu={toggleSubMenu}
            {...{ isOpen, active, setActive }}
          >
            <SubItem text="Create Project" />
            <SubItem text="Project List" />
          </MenuItem>

          <MenuItem icon={<FaUserPlus />} text="Hiring" {...{ isOpen, active, setActive }} />
          <MenuItem icon={<FaChartBar />} text="Report" {...{ isOpen, active, setActive }} />
        </ul>
      </div>

      {/* Settings */}
      <MenuItem
        icon={<FaCog />}
        text="Settings"
        {...{ isOpen, active, setActive }}
      />
    </div>
  );
};

const MenuItem = ({
  icon,
  text,
  isOpen,
  active,
  setActive,
  hasArrow,
  children,
  isSubOpen,
  toggleSubMenu,
}) => {
  const isActive = active === text;

  const handleClick = () => {
    if (hasArrow) toggleSubMenu(text);
    else setActive(text);
  };

  return (
    <li className="relative">
      <div
        onClick={handleClick}
        className={`flex items-center ${
          isOpen ? "justify-between px-4" : "justify-center px-0"
        } py-2 rounded-lg cursor-pointer transition-all duration-200
        ${isActive ? "bg-white text-black" : "hover:bg-white hover:text-black"}`}
      >
        {/* Active Indicator (only when open) */}
        {isActive && isOpen && (
          <div className="absolute -left-4 top-2 bottom-2 w-1 bg-white rounded-full"></div>
        )}

        <div className={`flex items-center ${isOpen ? "gap-3" : ""}`}>
          <div className="text-lg flex items-center justify-center w-6">
            {icon}
          </div>
          {isOpen && <span>{text}</span>}
        </div>

        {isOpen && hasArrow && (
          <FaChevronRight
            className={`transition-transform duration-200 ${
              isSubOpen ? "rotate-90" : ""
            }`}
          />
        )}
      </div>

      {/* Sub Menu */}
      {isOpen && isSubOpen && (
        <ul className="ml-10 mt-2 space-y-2 text-sm text-gray-300">
          {children}
        </ul>
      )}
    </li>
  );
};

const SubItem = ({ text }) => {
  return (
    <li className="cursor-pointer hover:text-white transition">
      {text}
    </li>
  );
};

export default Sidebar;