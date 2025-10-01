import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Loading from '../../Components/Loading/Loading'; 

export default function Users() {
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('users');
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: 'Alice', email: 'alice@example.com' },
          { id: 2, name: 'Bob', email: 'bob@example.com' },
        ];
  });

  const [selectedIds, setSelectedIds] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSave = () => {
    if (!name || !email) return alert('Please fill in both fields');

    if (editingId) {
      setUsers(users.map((u) => (u.id === editingId ? { ...u, name, email } : u)));
      setEditingId(null);
    } else {
      const newUser = { id: Date.now(), name, email };
      setUsers([...users, newUser]);
    }

    setName('');
    setEmail('');
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditingId(user.id);
  };

  const handleDelete = (user) => {
    if (window.confirm(`Delete ${user.name}?`)) {
      setUsers(users.filter((u) => u.id !== user.id));
      setSelectedIds(selectedIds.filter((id) => id !== user.id));
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Delete ${selectedIds.length} users?`)) {
      setUsers(users.filter((u) => !selectedIds.includes(u.id)));
      setSelectedIds([]);
    }
  };

  if (isLoading) return <Loading />; // Show loader while loading

  return (
    <div className="min-h-[92vh] bg-gray-100 dark:bg-gray-800 p-6">
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-7xl mx-auto mt-20"
      >
        {/* Header & Form */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100">
            Users
          </h1>

          <div className="flex flex-col sm:flex-row gap-2 items-center">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 rounded border border-gray-300 dark:border-gray-700 focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3 py-2 rounded border border-gray-300 dark:border-gray-700 focus:outline-none"
            />
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              {editingId ? 'Save' : 'Add'}
            </button>
            {selectedIds.length > 0 && (
              <button
                onClick={handleBulkDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                Bulk Delete
              </button>
            )}
          </div>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedIds(users.map((u) => u.id));
                      } else {
                        setSelectedIds([]);
                      }
                    }}
                    checked={selectedIds.length === users.length && users.length > 0}
                  />
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-right text-sm font-medium text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(user.id)}
                      onChange={() => toggleSelect(user.id)}
                    />
                  </td>
                  <td className="px-6 py-3 text-gray-900 dark:text-gray-100">{user.name}</td>
                  <td className="px-6 py-3 text-gray-900 dark:text-gray-100">{user.email}</td>
                  <td className="px-6 py-3 text-right flex gap-2 justify-end">
                    <button
                      onClick={() => handleEdit(user)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center text-gray-500 dark:text-gray-300">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
