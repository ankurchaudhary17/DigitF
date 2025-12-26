import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, List, Package } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: LayoutGrid, label: 'Category', path: '/categories' },
    { icon: List, label: 'Subcategory', path: '/subcategories' },
    { icon: Package, label: 'Products', path: '/products' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-white h-full border-r border-gray-200">
      {menuItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            data-testid={`nav-${item.label.toLowerCase()}`}
            className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-colors ${
              isActive(item.path)
                ? 'bg-yellow-100 text-gray-900 border-r-4 border-yellow-400'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default Sidebar;