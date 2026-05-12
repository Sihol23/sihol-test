import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-black bg-gray-100 px-3 py-1.5 rounded-md font-semibold transition-all"
      : "text-gray-500 hover:text-black hover:bg-gray-50 px-3 py-1.5 rounded-md transition-all";

  return (
    <nav className="flex justify-between items-center px-8 py-3 bg-white border-b border-gray-200">
      <div className="font-bold text-lg tracking-wide font-mono text-gray-900">
        Expense Tracker
      </div>

      <div className="flex space-x-2 text-sm font-medium">
        <NavLink to="/" className={navLinkClass}>
          Transaction
        </NavLink>
        
        <NavLink to="/accounts" className={navLinkClass}>
          Accounts
        </NavLink>
        
        <NavLink to="/settings" className={navLinkClass}>
          Settings
        </NavLink>
      </div>

      <div className="flex items-center space-x-2 text-sm font-medium cursor-pointer hover:opacity-80 transition-opacity">
        <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-xs">
          👤
        </div>
        <span className="text-gray-700">My Name</span>
      </div>
    </nav>
  );
}