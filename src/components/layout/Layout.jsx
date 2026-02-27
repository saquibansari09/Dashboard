import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-200 p-2 sm:p-4">
      <div className="flex flex-1 bg-white rounded-3xl overflow-hidden shadow">
        <Sidebar />
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <Topbar />
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;