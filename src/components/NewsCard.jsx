import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

const NewsCard = ({ news }) => {
  return (
    <div className="glass-card rounded-xl overflow-hidden shine-effect group cursor-pointer">
      <div className="relative h-40 overflow-hidden">
        <img 
          src={news.image} 
          alt={news.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="news-overlay absolute inset-0" />
        <span className="absolute top-3 left-3 px-2 py-1 bg-emerald-500/80 rounded text-xs font-semibold text-white">
          {news.category}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
          <Calendar className="w-3 h-3" />
          {news.date}
        </div>
        <h3 className="text-sm font-semibold text-white mb-2 line-clamp-2 group-hover:text-emerald-400 transition-colors">
          {news.title}
        </h3>
        <p className="text-xs text-gray-500 line-clamp-2 mb-3">
          {news.excerpt}
        </p>
        <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
          Читать далее
          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
