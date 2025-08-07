import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTheme } from '../../context/ThemeContext';
import { TrashIcon, PencilIcon, PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Sidebar from '../Sidebar';
import Navbar from '../Navbar';

const Products = () => {
  const { isDark } = useTheme();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    title: '',
    price: '',
    description: ''
  });

  // Fetch products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://dummyjson.com/products');
      setProducts(response.data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search) {
      fetchProducts();
      return;
    }
    try {
      setLoading(true);
      const response = await axios.get(`https://dummyjson.com/products/search?q=${search}`);
      setProducts(response.data.products);
    } catch (error) {
      console.error('Error searching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://dummyjson.com/products/add', newProduct);
      setProducts([...products, response.data]);
      setNewProduct({ title: '', price: '', description: '' });
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleEdit = async (id) => {
    try {
      const response = await axios.put(`https://dummyjson.com/products/${id}`, editingProduct);
      setProducts(products.map(p => p.id === id ? response.data : p));
      setEditingProduct(null);
    } catch (error) {
      console.error('Error editing product:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://dummyjson.com/products/${id}`);
      setProducts(products.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-[#1a1f2e]' : 'bg-gray-50'}`}>
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <div className="p-6">
          <div className="mb-6">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className={`flex-1 p-2 rounded-lg ${isDark ? 'bg-gray-700 text-white' : 'bg-white'}`}
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2"
              >
                <MagnifyingGlassIcon className="w-5 h-5" />
                Search
              </button>
            </form>
          </div>
          <form onSubmit={handleAdd} className="mb-6 flex gap-2">
            <input
              type="text"
              value={newProduct.title}
              onChange={(e) => setNewProduct({...newProduct, title: e.target.value})}
              placeholder="Title"
              className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 text-white' : 'bg-white'}`}
            />
            <input
              type="number"
              value={newProduct.price}
              onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
              placeholder="Price"
              className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 text-white' : 'bg-white'}`}
            />
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded-lg flex items-center gap-2"
            >
              <PlusIcon className="w-5 h-5" />
              Add Product
            </button>
          </form>

          <div className={`rounded-lg overflow-hidden ${isDark ? 'bg-[#242937]' : 'bg-white'} shadow-lg`}>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className={isDark ? 'bg-gray-700' : 'bg-gray-50'}>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={product.id} className={isDark ? 'text-gray-300' : 'text-gray-900'}>
                    <td className="px-6 py-4">{product.id}</td>
                    <td className="px-6 py-4">
                      {editingProduct?.id === product.id ? (
                        <input
                          type="text"
                          value={editingProduct.title}
                          onChange={(e) => setEditingProduct({...editingProduct, title: e.target.value})}
                          className={`p-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
                        />
                      ) : (
                        product.title
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {editingProduct?.id === product.id ? (
                        <input
                          type="number"
                          value={editingProduct.price}
                          onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                          className={`p-1 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}
                        />
                      ) : (
                        `$${product.price}`
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {editingProduct?.id === product.id ? (
                        <button
                          onClick={() => handleEdit(product.id)}
                          className="text-green-500 hover:text-green-700 mr-2"
                        >
                          Save
                        </button>
                      ) : (
                        <button
                          onClick={() => setEditingProduct(product)}
                          className="text-blue-500 hover:text-blue-700 mr-2"
                        >
                          <PencilIcon className="w-5 h-5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <TrashIcon className="w-5 h-5" />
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

export default Products;
