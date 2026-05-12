import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

const AccountsPage = () => (
  <div className="flex justify-center items-center h-64 text-gray-400 font-mono">
    [ Halaman Accounts Belum Dibuat ]
  </div>
);

const SettingsPage = () => (
  <div className="flex justify-center items-center h-64 text-gray-400 font-mono">
    [ Halaman Settings Belum Dibuat ]
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen text-gray-800 font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/accounts" element={<AccountsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </div>
    </Router>
  );
}