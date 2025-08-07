import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import Sidebar from '../Sidebar';
import Navbar from '../Navbar';
import { 
  BarChart, Bar, 
  LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { 
  ChartBarIcon, 
  UsersIcon, 
  CurrencyDollarIcon, 
  ShoppingCartIcon 
} from '@heroicons/react/24/solid'; // Changed to solid icons

const chartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 700 },
];

const Dash = () => {
  const { t } = useTranslation();
  const { isDark } = useTheme();

  const stats = [
    { 
      title: t('dashboard.stats.earnings'),
      value: '$350.4',
      increase: '+25%',
      icon: CurrencyDollarIcon,
      iconColor: 'text-blue-500',
      bgColor: 'bg-blue-500/20'
    },
    { 
      title: t('dashboard.stats.sales'),
      value: '574',
      increase: '+12%',
      icon: ShoppingCartIcon,
      iconColor: 'text-green-500',
      bgColor: 'bg-green-500/20'
    },
    { 
      title: t('dashboard.stats.users'),
      value: '2,453',
      increase: '+18%',
      icon: UsersIcon,
      iconColor: 'text-purple-500',
      bgColor: 'bg-purple-500/20'
    },
    { 
      title: t('dashboard.stats.revenue'),
      value: '$37.5K',
      increase: '+15%',
      icon: ChartBarIcon,
      iconColor: 'text-orange-500',
      bgColor: 'bg-orange-500/20'
    },
  ];

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#1a1f2e]' : 'bg-gray-50'}`}>
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        
        <main className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
              <div 
                key={stat.title}
                className={`p-6 rounded-xl ${isDark ? 'bg-[#242937]' : 'bg-white'} 
                  shadow-lg transition-all duration-300`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {stat.title}
                    </p>
                    <h3 className={`text-2xl font-bold mt-2 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
                      {stat.value}
                    </h3>
                    <span className="text-green-500 text-sm font-medium">{stat.increase}</span>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className={`p-6 rounded-xl ${isDark ? 'bg-[#242937]' : 'bg-white'} shadow-lg`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
                {t('dashboard.charts.weeklyRevenue')}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
                  <XAxis dataKey="name" stroke={isDark ? '#9ca3af' : '#6b7280'} />
                  <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: isDark ? '#1f2937' : 'white',
                      border: 'none',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="value" fill="#8884d8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className={`p-6 rounded-xl ${isDark ? 'bg-[#242937]' : 'bg-white'} shadow-lg`}>
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
                {t('dashboard.charts.salesLine')}
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
                  <XAxis dataKey="name" stroke={isDark ? '#9ca3af' : '#6b7280'} />
                  <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: isDark ? '#1f2937' : 'white',
                      border: 'none',
                      borderRadius: '8px',
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#8884d8" 
                    strokeWidth={2}
                    dot={{ fill: '#8884d8', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dash;
