import React from "react";
import { useTranslation } from "react-i18next";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Users, ShoppingCart, Package, DollarSign } from "lucide-react";

const data = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 300 },
  { name: "Mar", users: 500 },
  { name: "Apr", users: 200 },
  { name: "May", users: 700 },
];

const stats = [
  {
    title: "users",
    value: 1280,
    icon: <Users className="w-6 h-6 text-blue-500" />,
    bg: "bg-blue-100 dark:bg-blue-900",
  },
  {
    title: "products",
    value: 320,
    icon: <Package className="w-6 h-6 text-green-500" />,
    bg: "bg-green-100 dark:bg-green-900",
  },
  {
    title: "orders",
    value: 98,
    icon: <ShoppingCart className="w-6 h-6 text-yellow-500" />,
    bg: "bg-yellow-100 dark:bg-yellow-900",
  },
  {
    title: "income",
    value: "$12.3k",
    icon: <DollarSign className="w-6 h-6 text-purple-500" />,
    bg: "bg-purple-100 dark:bg-purple-900",
  },
];

const DashboardContent = () => {
  const { t } = useTranslation();

  return (
    <div className="p-6 space-y-6 w-full">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white">{t("dashboard")}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className={`rounded-xl p-4 flex items-center justify-between shadow ${item.bg}`}
          >
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{t(item.title)}</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{item.value}</p>
            </div>
            <div>{item.icon}</div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">{t("user_growth")}</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">{t("recent_users")}</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-700 dark:text-gray-200">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="py-2 px-4">{t("name")}</th>
                <th className="py-2 px-4">{t("email")}</th>
                <th className="py-2 px-4">{t("status")}</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="border-b border-gray-100 dark:border-gray-700">
                  <td className="py-2 px-4">User {i}</td>
                  <td className="py-2 px-4">user{i}@example.com</td>
                  <td className="py-2 px-4">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;
