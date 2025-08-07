import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTheme } from '../../context/ThemeContext';
import { Trash, Pencil, Plus, Search } from 'lucide-react';
import Sidebar from '../Sidebar';
import Navbar from '../Navbar';
import { useTranslation } from 'react-i18next';

const Users = () => {
  const { isDark } = useTheme();
  const { t } = useTranslation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://dummyjson.com/users?limit=100');
      setUsers(response.data.users);
    } catch (error) {
      console.error('Foydalanuvchilarni yuklashda xatolik:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search) {
      fetchUsers();
      return;
    }
    try {
      setLoading(true);
      const response = await axios.get(`https://dummyjson.com/users/search?q=${search}`);
      setUsers(response.data.users);
    } catch (error) {
      console.error('Foydalanuvchilarni qidirishda xatolik:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://dummyjson.com/users/add', newUser);
      setUsers([...users, { ...response.data, id: users.length + 1 }]);
      setNewUser({ firstName: '', lastName: '', email: '' });
    } catch (error) {
      console.error('Foydalanuvchi qo\'shishda xatolik:', error);
    }
  };

  const handleEdit = async (id) => {
    try {
      const response = await axios.put(`https://dummyjson.com/users/${id}`, editingUser);
      setUsers(users.map(u => u.id === id ? response.data : u));
      setEditingUser(null);
    } catch (error) {
      console.error('Foydalanuvchini tahrirlashda xatolik:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://dummyjson.com/users/${id}`);
      setUsers(users.filter(u => u.id !== id));
    } catch (error) {
      console.error('Foydalanuvchini o\'chirishda xatolik:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl text-gray-600">{t("users.loading")}</div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#1a1f2e]' : 'bg-gray-50'} text-sm`}>
      <Sidebar />
      <div className="ml-0 sm:ml-64">
        <Navbar />
        <div className="p-4 sm:p-6">
          {/* Search Form */}
          <div className="mb-4">
            <form onSubmit={handleSearch} className="flex flex-wrap gap-2 w-full">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("users.searchPlaceholder")}
                className={`w-full sm:w-auto flex-1 p-2 rounded-lg ${isDark ? 'bg-gray-700 text-white' : 'bg-white'}`}
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                {t("users.search")}
              </button>
            </form>
          </div>

          {/* Add Form */}
          <form onSubmit={handleAdd} className="mb-6 flex flex-wrap gap-2 w-full">
            <input
              type="text"
              value={newUser.firstName}
              onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })}
              placeholder={t("users.firstName")}
              className={`w-full sm:w-auto p-2 rounded-lg ${isDark ? 'bg-gray-700 text-white' : 'bg-white'}`}
            />
            <input
              type="text"
              value={newUser.lastName}
              onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })}
              placeholder={t("users.lastName")}
              className={`w-full sm:w-auto p-2 rounded-lg ${isDark ? 'bg-gray-700 text-white' : 'bg-white'}`}
            />
            <input
              type="email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              placeholder={t("users.email")}
              className={`w-full sm:w-auto p-2 rounded-lg ${isDark ? 'bg-gray-700 text-white' : 'bg-white'}`}
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-4 py-2 bg-green-500 text-white rounded-lg flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              {t("users.add")}
            </button>
          </form>

          <div className={`rounded-lg overflow-x-auto ${isDark ? 'bg-[#242937]' : 'bg-white'} shadow-lg`}>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className={isDark ? 'bg-gray-700' : 'bg-gray-50'}>
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">{t("users.id")}</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">{t("users.firstName")}</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">{t("users.lastName")}</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">{t("users.email")}</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">{t("users.actions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className={isDark ? 'text-gray-300' : 'text-gray-900'}>
                    <td className="px-4 py-2">{user.id}</td>
                    <td className="px-4 py-2">
                      {editingUser?.id === user.id ? (
                        <input
                          type="text"
                          value={editingUser.firstName}
                          onChange={(e) => setEditingUser({ ...editingUser, firstName: e.target.value })}
                          className={`w-full p-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
                        />
                      ) : (
                        user.firstName
                      )}
                    </td>
                    <td className="px-4 py-2">
                      {editingUser?.id === user.id ? (
                        <input
                          type="text"
                          value={editingUser.lastName}
                          onChange={(e) => setEditingUser({ ...editingUser, lastName: e.target.value })}
                          className={`w-full p-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
                        />
                      ) : (
                        user.lastName
                      )}
                    </td>
                    <td className="px-4 py-2">
                      {editingUser?.id === user.id ? (
                        <input
                          type="email"
                          value={editingUser.email}
                          onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                          className={`w-full p-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
                        />
                      ) : (
                        user.email
                      )}
                    </td>
                    <td className="px-4 py-2 flex flex-wrap gap-2 items-center">
                      {editingUser?.id === user.id ? (
                        <button
                          onClick={() => handleEdit(user.id)}
                          className="text-green-500 hover:text-green-700"
                        >
                          {t("users.save")}
                        </button>
                      ) : (
                        <button
                          onClick={() => setEditingUser(user)}
                          className="text-blue-500 hover:text-blue-700"
                        >
                          <Pencil className="w-5 h-5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Users;
