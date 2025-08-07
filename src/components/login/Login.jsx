import React, { useState } from 'react';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { useTranslation } from 'react-i18next'; 
import { useAppContext } from '../context/AppContext.jsx'; 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const { theme, toggleTheme } = useAppContext();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    axios.post('https://dummyjson.com/auth/login', {
      username,
      password
    })
    .then((res) => {
      if (res.status === 200) {
        const token = res.data.token;
        localStorage.setItem("token", token);
        toast.success(t('loginSuccess'));
        navigate('/dashboard');
      } else {
        toast.error(t('loginFailed'));
      }
    })
    .catch(() => {
      toast.error(t('loginFailed'));
    });

    console.log('Logging in with:', username, password);
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setIsMenuOpen(false);
  };

  return (
    <div className={`flex items-center justify-center min-h-screen ${theme === 'dark' ? 'bg-[#0f172a]' : 'bg-gray-100'}`}>
      <div className={`relative p-8 w-full max-w-md bg-white dark:bg-[#1e293b] backdrop-blur-md rounded-2xl shadow-xl dark:shadow-2xl`}>
        <div className="absolute top-4 right-4">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
          >
            <BsThreeDotsVertical size={24} />
          </button>
          {isMenuOpen && (
            <div className={`absolute right-0 mt-2 w-48 bg-white/90 dark:bg-[#334155]/90 backdrop-blur-md rounded-lg shadow-lg p-2 z-10 text-gray-800 dark:text-white`}>
              <div className="p-2 font-bold">{t('language')}:</div>
              <button 
                onClick={() => changeLanguage('uz')} 
                className="w-full text-left p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                {t('uzbek')}
              </button>
              <button 
                onClick={() => changeLanguage('ru')} 
                className="w-full text-left p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                {t('russian')}
              </button>
              <button 
                onClick={() => changeLanguage('en')} 
                className="w-full text-left p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                {t('english')}
              </button>
              <hr className="my-2 border-gray-300 dark:border-gray-600" />
              <button 
                onClick={toggleTheme} 
                className="w-full text-left p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-md transition-colors"
              >
                {theme === 'dark' ? t('light') : t('dark')}
              </button>
            </div>
          )}
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{t('welcome')}</h1>
          <p className="text-gray-600 dark:text-gray-400">{t('signIn')}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="flex flex-col">
            <label className="text-gray-600 dark:text-gray-400 mb-1">{t('username')}</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder={t('username')}
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="text-gray-600 dark:text-gray-400 mb-1">{t('password')}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder={t('password')}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 mt-6 bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold rounded-lg hover:from-green-500 hover:to-green-700 transition-colors"
          >
            {t('login')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
