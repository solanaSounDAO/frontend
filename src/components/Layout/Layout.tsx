import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface User {
  username: string;
  profileImage: string;
  tokensOwned: number;
  nftsOwned: number;
}

interface LayoutProps {
  children: React.ReactNode;
  user?: User;
  onWalletConnect: () => void;
}

export default function Layout({ children, user, onWalletConnect }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-950">
      <Header user={user} onWalletConnect={onWalletConnect} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}