import React from 'react';
import Layout from '@/components/Layout';
import { getUser } from '@/utils/auth';

const Dashboard = () => {
  const user = getUser();

  return (
    <Layout>
      <div className="h-full flex items-center justify-center" data-testid="dashboard">
        <div className="text-center">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-20 h-20 bg-purple-700 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-4xl">D</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">digitalflake</h1>
          <p className="text-xl text-gray-600">Welcome to Digitalflake admin</p>
          {user && (
            <p className="text-gray-500 mt-4">Hello, {user.name}!</p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;