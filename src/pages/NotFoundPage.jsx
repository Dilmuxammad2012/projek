import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertTriangle, Construction } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="page-transition flex flex-col items-center justify-center py-20">
      <div className="w-20 h-20 rounded-full bg-yellow-500/10 flex items-center justify-center mb-4">
        <Construction className="w-10 h-10 text-yellow-400" />
      </div>
      <h1 className="text-4xl font-bold font-display text-white mb-2">Скоро</h1>
      <p className="text-gray-500 mb-2 text-center max-w-md">
        Этот раздел находится в разработке. Скоро здесь появится много интересного!
      </p>
      <p className="text-xs text-gray-600 mb-6">404 — Страница не найдена</p>
      <Link 
        to="/"
        className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
      >
        <Home className="w-4 h-4" />
        На главную
      </Link>
    </div>
  );
};

export default NotFoundPage;
