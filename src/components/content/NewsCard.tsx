import React from 'react';
import { Link } from 'react-router-dom';
import type { NewsArticle } from '../../data/news';
import { Star, Clock } from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  return (
    <Link 
      to={`/news/${article.slug}`}
      className="bg-white border border-brand-border rounded-2xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300 group flex flex-col md:flex-row gap-4 p-4 select-none cursor-pointer"
    >
      
      {/* Thumbnail */}
      <div className="w-full md:w-44 aspect-[16/10] md:h-28 overflow-hidden rounded-xl bg-brand-light flex-shrink-0 relative">
        <img
          src={article.thumbnail}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {article.rating && (
          <span className="absolute top-2 left-2 bg-brand-dark/90 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-md">
            <Star size={10} className="fill-amber-400 text-amber-400" />
            <span>{article.rating}</span>
          </span>
        )}
      </div>

      {/* Content details */}
      <div className="flex-1 flex flex-col justify-between py-1">
        <div>
          {/* Category */}
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-red mb-1.5 block">
            {article.category}
          </span>
          {/* Title */}
          <h4 className="font-extrabold text-sm md:text-base text-brand-dark leading-snug group-hover:text-brand-red transition-colors line-clamp-2">
            {article.title}
          </h4>
          {/* Summary */}
          <p className="text-xs text-brand-muted mt-1.5 line-clamp-2 font-medium">
            {article.summary}
          </p>
        </div>

        {/* Author + Time */}
        <div className="flex items-center gap-3 text-[10px] text-brand-muted font-bold mt-3">
          <span>By {article.author}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock size={11} />
            <span>{article.readTime}</span>
          </div>
        </div>
      </div>

    </Link>
  );
};
