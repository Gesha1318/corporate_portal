import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="app-header">
      <nav>
        <Link to="/">Главная</Link>
        <Link to="/documents">Документы</Link>
        <Link to="/articles">Статьи</Link>
        <Link to="/settings">Настройки</Link>
      </nav>
    </header>
  );
}

export default Header;