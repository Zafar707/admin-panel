import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { 
  HomeIcon, 
  ShoppingBagIcon,  
  UserGroupIcon,
  ArrowLeftOnRectangleIcon,
  SunIcon,
  MoonIcon 
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const { t, i18n } = useTranslation();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { title: t('sidebar.dashboard'), icon: HomeIcon, path: '/' },
    { title: t('sidebar.products'), icon: ShoppingBagIcon, path: '/products' }, // Changed from analytics
    { title: t('sidebar.users'), icon: UserGroupIcon, path: '/users' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className={`fixed left-0 h-screen w-64 ${isDark ? 'bg-gray-800 text-white' : 'bg-white'} shadow-lg`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-xl font-bold">{t('sidebar.title')}</h1>
      </div>

      <nav className="p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) => `
              flex items-center space-x-3 p-3 rounded-lg mb-2 
              ${isActive ? (isDark ? 'bg-gray-700' : 'bg-gray-100') : ''} 
              ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon className={`h-6 w-6 ${isActive ? 'text-blue-500' : ''}`} />
                <span>{item.title}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-0 w-full p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <span>{t('sidebar.darkMode')}</span>
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
          >
            {isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span>{t('sidebar.language')}</span>
          <select
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            value={i18n.language}
            className={`px-2 py-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
          >
            <option value="en">English</option>
            <option value="ru">Русский</option>
            <option value="uz">O'zbek</option>
          </select>
        </div>

        <button
          onClick={handleLogout}
          className={`flex items-center space-x-3 w-full p-3 rounded-lg 
            ${isDark ? 'hover:bg-gray-700 text-red-400' : 'hover:bg-gray-100 text-red-600'}`}
        >
          <ArrowLeftOnRectangleIcon className="h-6 w-6" />
          <span>{t('logout')}</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
