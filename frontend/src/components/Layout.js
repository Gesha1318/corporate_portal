import React from 'react';
import Header from './Header';
import './Layout.css'; // Создадим этот файл со стилями

function Layout({ children }) {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        {children}
      </main>
      <footer className="app-footer">
        © 2023 Корпоративный портал
      </footer>
    </div>
  );
}

export default Layout;