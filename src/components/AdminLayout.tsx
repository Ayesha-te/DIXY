import React from 'react';
import AdminNavbar from '@/components/AdminNavbar';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar />
      <main className="py-6">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;