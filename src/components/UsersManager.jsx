import React, { useState } from 'react';
import { 
  FiSearch, FiSlash, FiCheck, FiTrash2, FiEye, 
  FiEdit2, FiMail, FiMessageCircle, FiShoppingCart,
  FiHeart, FiStar, FiX, FiUsers, FiShield, FiUser,
  FiAward, FiBook, FiMessageSquare, FiActivity
} from 'react-icons/fi';

export default function UsersManager() {
  const [users, setUsers] = useState([
    { 
      id: 1, 
      name: 'Ali Valiyev', 
      email: 'ali@mail.com', 
      avatar: 'https://i.pravatar.cc/150?u=1',
      loginMethod: 'google',
      status: 'online',
      role: 'user',
      joined: '2024-01-15',
      stats: {
        mangaRead: 45,
        comments: 23,
        likes: 67,
        purchases: 12,
        cart: [
          { id: 101, title: 'Naruto', chapters: 45, thumbnail: 'https://cdn.dummyjson.com/product-images/1/thumbnail.jpg' },
          { id: 102, title: 'One Piece', chapters: 78, thumbnail: 'https://cdn.dummyjson.com/product-images/2/thumbnail.jpg' }
        ],
        likedManga: [
          { id: 101, title: 'Naruto' },
          { id: 103, title: 'Attack on Titan' },
          { id: 105, title: 'Demon Slayer' }
        ],
        recentlyRead: [
          { id: 101, title: 'Naruto', chapter: 45 },
          { id: 102, title: 'One Piece', chapter: 78 },
          { id: 104, title: 'Jujutsu Kaisen', chapter: 23 }
        ]
      }
    },
    { 
      id: 2, 
      name: 'Zebo Karimova', 
      email: 'zebo@mail.com', 
      avatar: 'https://i.pravatar.cc/150?u=2',
      loginMethod: 'telegram',
      status: 'offline',
      role: 'moderator',
      joined: '2024-02-20',
      stats: {
        mangaRead: 78,
        comments: 56,
        likes: 134,
        purchases: 23,
        cart: [],
        likedManga: [
          { id: 102, title: 'One Piece' },
          { id: 104, title: 'Jujutsu Kaisen' }
        ],
        recentlyRead: [
          { id: 102, title: 'One Piece', chapter: 78 },
          { id: 106, title: 'Chainsaw Man', chapter: 34 }
        ]
      }
    },
    { 
      id: 3, 
      name: 'Bobur Aliyev', 
      email: 'bobur@mail.com', 
      avatar: 'https://i.pravatar.cc/150?u=3',
      loginMethod: 'sms',
      status: 'banned',
      role: 'user',
      joined: '2024-01-10',
      stats: {
        mangaRead: 12,
        comments: 3,
        likes: 5,
        purchases: 1,
        cart: [],
        likedManga: [],
        recentlyRead: []
      }
    },
    { 
      id: 4, 
      name: 'Dildora Rahimova', 
      email: 'dildora@mail.com', 
      avatar: 'https://i.pravatar.cc/150?u=4',
      loginMethod: 'google',
      status: 'online',
      role: 'admin',
      joined: '2023-12-01',
      stats: {
        mangaRead: 156,
        comments: 234,
        likes: 345,
        purchases: 56,
        cart: [
          { id: 106, title: 'Jujutsu Kaisen', chapters: 23, thumbnail: 'https://cdn.dummyjson.com/product-images/6/thumbnail.jpg' },
          { id: 107, title: 'Chainsaw Man', chapters: 34, thumbnail: 'https://cdn.dummyjson.com/product-images/7/thumbnail.jpg' }
        ],
        likedManga: [
          { id: 101, title: 'Naruto' },
          { id: 102, title: 'One Piece' },
          { id: 103, title: 'Attack on Titan' },
          { id: 104, title: 'Jujutsu Kaisen' },
          { id: 105, title: 'Demon Slayer' }
        ],
        recentlyRead: [
          { id: 106, title: 'Jujutsu Kaisen', chapter: 23 },
          { id: 107, title: 'Chainsaw Man', chapter: 34 },
          { id: 108, title: 'Spy x Family', chapter: 45 }
        ]
      }
    },
    { 
      id: 5, 
      name: 'Jasur Toshmatov', 
      email: 'jasur@mail.com', 
      avatar: 'https://i.pravatar.cc/150?u=5',
      loginMethod: 'telegram',
      status: 'online',
      role: 'translator',
      joined: '2024-03-05',
      stats: {
        mangaRead: 23,
        comments: 12,
        likes: 34,
        purchases: 5,
        cart: [],
        likedManga: [
          { id: 101, title: 'Naruto' },
          { id: 105, title: 'Demon Slayer' }
        ],
        recentlyRead: [
          { id: 101, title: 'Naruto', chapter: 45 },
          { id: 105, title: 'Demon Slayer', chapter: 23 }
        ]
      }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRole, setFilterRole] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const getLoginIcon = (method) => {
    switch(method) {
      case 'google': return <FiMail className="text-red-500" />;
      case 'telegram': return <FiMessageCircle className="text-blue-500" />;
      case 'sms': return <FiMessageSquare className="text-green-500" />;
      default: return <FiUser className="text-gray-500" />;
    }
  };

  const getRoleBadge = (role) => {
    switch(role) {
      case 'admin':
        return <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold flex items-center gap-1"><FiAward /> Admin</span>;
      case 'moderator':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold flex items-center gap-1"><FiShield /> Moderator</span>;
      case 'translator':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold flex items-center gap-1"><FiBook /> Tarjimon</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold flex items-center gap-1"><FiUser /> O'quvchi</span>;
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'online':
        return <span className="flex items-center gap-1 text-green-600 text-sm"><FiActivity className="text-green-500" /> Online</span>;
      case 'offline':
        return <span className="flex items-center gap-1 text-gray-500 text-sm"><FiActivity className="text-gray-400" /> Offline</span>;
      case 'banned':
        return <span className="flex items-center gap-1 text-red-600 text-sm"><FiSlash className="text-red-500" /> Bloklangan</span>;
      default:
        return <span className="text-gray-500 text-sm">{status}</span>;
    }
  };

  const toggleBan = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'banned' ? 'online' : 'banned' }
        : user
    ));
  };

  const deleteUser = (userId) => {
    if (window.confirm('Bu foydalanuvchini o\'chirishni xohlaysizmi?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  const changeRole = (userId, newRole) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, role: newRole } : user
    ));
    setShowRoleModal(false);
  };

  const viewUserDetails = (user) => {
    setSelectedUser(user);
    setShowUserModal(true);
  };

  const totalUsers = users.length;
  const onlineUsers = users.filter(u => u.status === 'online').length;
  const bannedUsers = users.filter(u => u.status === 'banned').length;
  const totalReads = users.reduce((acc, u) => acc + u.stats.mangaRead, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <FiUsers className="text-indigo-600" />
          Foydalanuvchilar boshqaruvi
          <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
            {totalUsers} ta
          </span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-lg border-l-4 border-blue-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Jami foydalanuvchilar</p>
              <p className="text-2xl font-bold text-gray-800">{totalUsers}</p>
            </div>
            <FiUsers className="text-3xl text-blue-500 opacity-50" />
          </div>
          <p className="text-xs text-gray-400 mt-2">Oxirgi 30 kunda +12</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-lg border-l-4 border-green-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Online</p>
              <p className="text-2xl font-bold text-green-600">{onlineUsers}</p>
            </div>
            <FiActivity className="text-3xl text-green-500 opacity-50" />
          </div>
          <p className="text-xs text-gray-400 mt-2">Hozir saytda</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-lg border-l-4 border-red-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">Bloklangan</p>
              <p className="text-2xl font-bold text-red-600">{bannedUsers}</p>
            </div>
            <FiSlash className="text-3xl text-red-500 opacity-50" />
          </div>
          <p className="text-xs text-gray-400 mt-2">Qoidalarni buzgan</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-lg border-l-4 border-purple-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-500">O'qilgan mangalar</p>
              <p className="text-2xl font-bold text-purple-600">{totalReads}</p>
            </div>
            <FiBook className="text-3xl text-purple-500 opacity-50" />
          </div>
          <p className="text-xs text-gray-400 mt-2">Jami</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Foydalanuvchi ismi yoki email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Barcha statuslar</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="banned">Bloklangan</option>
          </select>

          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Barcha rollar</option>
            <option value="admin">Admin</option>
            <option value="moderator">Moderator</option>
            <option value="translator">Tarjimon</option>
            <option value="user">O'quvchi</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Foydalanuvchi</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Kirish usuli</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Statistika</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Roli</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Holati</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={user.avatar} 
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-medium text-gray-800">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                        <div className="text-xs text-gray-400">Qo'shilgan: {user.joined}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getLoginIcon(user.loginMethod)}
                      <span className="text-sm capitalize">{user.loginMethod}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-sm" title="O'qilgan mangalar">
                        <FiBook className="text-indigo-500" />
                        <span>{user.stats.mangaRead}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm" title="Sharhlar">
                        <FiMessageSquare className="text-green-500" />
                        <span>{user.stats.comments}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm" title="Yoqtirishlar">
                        <FiHeart className="text-red-500" />
                        <span>{user.stats.likes}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm" title="Sotib olingan">
                        <FiShoppingCart className="text-blue-500" />
                        <span>{user.stats.purchases}</span>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    {getRoleBadge(user.role)}
                  </td>

                  <td className="px-6 py-4">
                    {getStatusBadge(user.status)}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => viewUserDetails(user)}
                        className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                        title="Foydalanuvchi ma'lumotlarini ko'rish"
                      >
                        <FiEye />
                      </button>

                      <button
                        onClick={() => {
                          setUserToEdit(user);
                          setShowRoleModal(true);
                        }}
                        className="p-2 bg-yellow-100 text-yellow-600 rounded-lg hover:bg-yellow-200 transition"
                        title="Rolni o'zgartirish"
                      >
                        <FiEdit2 />
                      </button>

                      <button
                        onClick={() => toggleBan(user.id)}
                        className={`p-2 rounded-lg transition ${
                          user.status === 'banned'
                            ? 'bg-green-100 text-green-600 hover:bg-green-200'
                            : 'bg-red-100 text-red-600 hover:bg-red-200'
                        }`}
                        title={user.status === 'banned' ? 'Blokdan chiqarish' : 'Bloklash'}
                      >
                        {user.status === 'banned' ? <FiCheck /> : <FiSlash />}
                      </button>

                      <button
                        onClick={() => deleteUser(user.id)}
                        className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                        title="O'chirish"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <FiSearch className="mx-auto text-5xl text-gray-300 mb-4" />
            <p className="text-gray-500">Hech qanday foydalanuvchi topilmadi</p>
          </div>
        )}
      </div>

      {showUserModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-gray-200 sticky top-0 bg-white">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <FiUser className="text-indigo-600" />
                {selectedUser.name} ma'lumotlari
              </h2>
              <button 
                onClick={() => setShowUserModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                <FiX />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-center gap-6 bg-gray-50 p-6 rounded-xl">
                <img 
                  src={selectedUser.avatar} 
                  alt={selectedUser.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800">{selectedUser.name}</h3>
                  <p className="text-gray-600">{selectedUser.email}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="flex items-center gap-1 text-sm">
                      {getLoginIcon(selectedUser.loginMethod)}
                      {selectedUser.loginMethod}
                    </span>
                    {getRoleBadge(selectedUser.role)}
                    {getStatusBadge(selectedUser.status)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <FiBook className="text-blue-600 text-xl mb-2" />
                  <p className="text-2xl font-bold text-blue-600">{selectedUser.stats.mangaRead}</p>
                  <p className="text-sm text-gray-600">O'qilgan</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl">
                  <FiMessageSquare className="text-green-600 text-xl mb-2" />
                  <p className="text-2xl font-bold text-green-600">{selectedUser.stats.comments}</p>
                  <p className="text-sm text-gray-600">Sharhlar</p>
                </div>
                <div className="bg-red-50 p-4 rounded-xl">
                  <FiHeart className="text-red-600 text-xl mb-2" />
                  <p className="text-2xl font-bold text-red-600">{selectedUser.stats.likes}</p>
                  <p className="text-sm text-gray-600">Yoqtirishlar</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl">
                  <FiShoppingCart className="text-purple-600 text-xl mb-2" />
                  <p className="text-2xl font-bold text-purple-600">{selectedUser.stats.purchases}</p>
                  <p className="text-sm text-gray-600">Sotib olingan</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <FiShoppingCart className="text-indigo-600" />
                  Savatdagi mangalar ({selectedUser.stats.cart.length})
                </h3>
                {selectedUser.stats.cart.length === 0 ? (
                  <p className="text-gray-500 text-center py-4 bg-gray-50 rounded-xl">Savat bo'sh</p>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {selectedUser.stats.cart.map(item => (
                      <div key={item.id} className="bg-gray-50 p-3 rounded-xl flex items-center gap-3">
                        <img 
                          src={item.thumbnail} 
                          alt={item.title}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div>
                          <p className="font-medium text-sm">{item.title}</p>
                          <p className="text-xs text-gray-500">{item.chapters} chapter</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <FiHeart className="text-red-500" />
                  Yoqtirgan mangalar ({selectedUser.stats.likedManga.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.stats.likedManga.map(manga => (
                    <span key={manga.id} className="px-3 py-1 bg-red-50 text-red-700 rounded-lg text-sm">
                      {manga.title}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                  <FiBook className="text-green-500" />
                  Yaqinda o'qiganlari
                </h3>
                <div className="space-y-2">
                  {selectedUser.stats.recentlyRead.map(item => (
                    <div key={item.id} className="bg-gray-50 p-3 rounded-xl flex justify-between items-center">
                      <span className="font-medium">{item.title}</span>
                      <span className="text-sm text-gray-500">Chapter {item.chapter}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showRoleModal && userToEdit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <FiEdit2 className="text-yellow-600" />
                Rolni o'zgartirish
              </h2>
              <button 
                onClick={() => setShowRoleModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FiX />
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-4">
                <span className="font-medium">{userToEdit.name}</span> uchun yangi rolni tanlang:
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => changeRole(userToEdit.id, 'admin')}
                  className="w-full p-4 bg-purple-50 hover:bg-purple-100 rounded-xl text-left flex items-center gap-3 transition"
                >
                  <FiAward className="text-purple-600" />
                  <div>
                    <p className="font-medium text-purple-700">Admin</p>
                    <p className="text-sm text-gray-500">To'liq huquqlar</p>
                  </div>
                </button>

                <button
                  onClick={() => changeRole(userToEdit.id, 'moderator')}
                  className="w-full p-4 bg-blue-50 hover:bg-blue-100 rounded-xl text-left flex items-center gap-3 transition"
                >
                  <FiShield className="text-blue-600" />
                  <div>
                    <p className="font-medium text-blue-700">Moderator</p>
                    <p className="text-sm text-gray-500">Sharhlarni boshqarish</p>
                  </div>
                </button>

                <button
                  onClick={() => changeRole(userToEdit.id, 'translator')}
                  className="w-full p-4 bg-green-50 hover:bg-green-100 rounded-xl text-left flex items-center gap-3 transition"
                >
                  <FiBook className="text-green-600" />
                  <div>
                    <p className="font-medium text-green-700">Tarjimon</p>
                    <p className="text-sm text-gray-500">Chapter qo'shish</p>
                  </div>
                </button>

                <button
                  onClick={() => changeRole(userToEdit.id, 'user')}
                  className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-xl text-left flex items-center gap-3 transition"
                >
                  <FiUser className="text-gray-600" />
                  <div>
                    <p className="font-medium text-gray-700">O'quvchi</p>
                    <p className="text-sm text-gray-500">Oddiy foydalanuvchi</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}