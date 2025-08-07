import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import axios from 'axios';

const Navbar = () => {
  const { t } = useTranslation();
  const { isDark } = useTheme();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.post('https://dummyjson.com/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        setUserData(response.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
      <nav className={`${isDark ? 'bg-gray-900' : 'bg-white'} shadow-md`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="animate-pulse flex items-center gap-4">
            <div className="h-10 w-10 bg-gray-300 rounded-full"></div>
            <div className="space-y-2">
              <div className="h-4 w-24 bg-gray-300 rounded"></div>
              <div className="h-3 w-32 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className={`${isDark ? 'bg-[#1a1f2e]' : 'bg-white'} shadow-md`}>
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <h1 className={`text-xl font-semibold ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
            {t('navbar.welcome')}
          </h1>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={userData?.image}
                alt={userData?.username}
                className="h-9 w-9 rounded-full object-cover ring-2 ring-blue-500"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-[#1a1f2e]"></span>
            </div>
            <div>
              <p className={`font-medium ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
                {userData?.firstName} {userData?.lastName}
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {userData?.email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
