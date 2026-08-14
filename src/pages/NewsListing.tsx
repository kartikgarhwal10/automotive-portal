import React, { useState } from 'react';
import { newsData } from '../data/news';
import { NewsCard } from '../components/content/NewsCard';
import { Newspaper, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NewsListing: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Launches', 'Reviews', 'Electric', 'Motorsport', 'Business'];

  const getFilteredNews = () => {
    if (activeCategory === 'All') return newsData;
    return newsData.filter(n => n.category === activeCategory);
  };

  const newsList = getFilteredNews();
  const trendingArticles = newsData.slice(0, 3); // Mock trending

  return (
    <div className="max-w-[1300px] mx-auto px-4 py-8 select-none text-left space-y-8 animate-fade-in">
      
      <div className="flex items-center gap-3 border-b border-brand-border pb-6">
        <div className="bg-brand-red/10 p-2.5 rounded-xl text-brand-red">
          <Newspaper size={24} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-brand-dark uppercase tracking-tight">
            Automotive News & Editorial Hub
          </h1>
          <p className="text-xs text-brand-muted mt-1 font-semibold">
            Expert opinions, road tests, green technology reports, and motorsport updates
          </p>
        </div>
      </div>

      {/* Category selector tabs */}
      <div className="flex border-b border-brand-border overflow-x-auto no-scrollbar pb-1.5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`pb-3 px-5 text-xs font-extrabold uppercase tracking-wider cursor-pointer border-b-2 transition-all whitespace-nowrap ${
              activeCategory === cat ? 'border-brand-red text-brand-red' : 'border-transparent text-brand-muted hover:text-brand-dark'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Double column layout: 70% content + 30% sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 items-start">
        
        {/* Left Column: News Grid (70%) */}
        <div className="lg:col-span-7 space-y-5">
          {newsList.length > 0 ? (
            newsList.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))
          ) : (
            <div className="bg-white border border-brand-border rounded-3xl p-8 text-center text-xs text-brand-muted font-bold py-16 shadow-premium">
              No news articles matching active category found.
            </div>
          )}
        </div>

        {/* Right Column: Sidebar (30%) */}
        <aside className="lg:col-span-3 space-y-8">
          
          {/* Trending stories */}
          <div className="bg-white border border-brand-border rounded-3xl p-5 shadow-premium space-y-4">
            <h3 className="font-extrabold text-xs text-brand-dark uppercase tracking-widest border-b border-brand-border pb-3 flex items-center gap-1.5">
              <Flame size={15} className="text-brand-red" />
              Trending Stories
            </h3>
            
            <div className="space-y-4">
              {trendingArticles.map((t, idx) => (
                <Link
                  key={t.id}
                  to={`/news/${t.slug}`}
                  className="flex gap-3 hover:text-brand-red transition-all cursor-pointer group"
                >
                  <span className="text-xl font-black text-brand-muted/40 italic leading-none">{idx + 1}</span>
                  <div className="text-xs">
                    <span className="text-[9px] text-brand-red font-extrabold uppercase tracking-wider block">{t.category}</span>
                    <span className="font-extrabold text-brand-dark group-hover:text-brand-red transition-colors line-clamp-2 mt-0.5">{t.title}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Newsletter sign */}
          <div className="bg-brand-dark text-white rounded-3xl p-6 border border-white/5 space-y-4 text-left shadow-premium">
            <h4 className="font-extrabold text-sm tracking-tight uppercase leading-none">Weekly News digest</h4>
            <p className="text-[11px] text-white/60 leading-relaxed font-semibold">
              Get the latest launches, test drives, and ex-showroom discount reports delivered straight to your inbox.
            </p>
            <form onSubmit={e => e.preventDefault()} className="space-y-2">
              <input
                type="email"
                required
                placeholder="name@example.com"
                className="w-full h-9 bg-white/10 text-white border border-white/10 rounded-xl px-3 text-xs focus:outline-none focus:border-brand-red"
              />
              <button
                type="submit"
                className="w-full h-9 bg-brand-red hover:bg-brand-red-hover text-white rounded-xl text-xs font-bold uppercase transition-colors"
              >
                Join Digest
              </button>
            </form>
          </div>

        </aside>

      </div>

    </div>
  );
};
