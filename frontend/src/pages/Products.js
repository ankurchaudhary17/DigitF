import React from 'react';
import Layout from '@/components/Layout';
import { Package } from 'lucide-react';

const Products = () => {
  return (
    <Layout>
      <div className="h-full flex items-center justify-center" data-testid="products-page">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-purple-100 rounded-full mb-6">
            <Package className="text-purple-700" size={48} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Products Management</h1>
          <p className="text-gray-600">
            Products section coming soon...
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Products;