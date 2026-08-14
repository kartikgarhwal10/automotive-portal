import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { newsData } from '../data/news';
import { vehiclesData } from '../data/vehicles';
import { Clock, ArrowLeft, Share2, Sparkles, MessageCircle } from 'lucide-react';

export const ArticleDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [copiedLink, setCopiedLink] = useState(false);

  const article = newsData.find((n) => n.slug === slug);

  if (!article) {
    return (
      <div className="max-w-[1300px] mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold text-brand-dark">Article Not Found</h2>
        <p className="text-xs text-brand-muted mt-2">The requested article slug is not available in our database.</p>
        <Link to="/news" className="mt-4 bg-brand-red text-white px-6 py-2 rounded-xl text-xs font-bold inline-block">
          Go to Newsroom
        </Link>
      </div>
    );
  }

  // Find related vehicles object
  const relatedVehiclesList = vehiclesData.filter((v) => article.relatedVehicles.includes(v.id));

  // Find 2 other related articles
  const otherArticles = newsData.filter((n) => n.id !== article.id).slice(0, 2);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="max-w-[850px] mx-auto px-4 py-8 select-none text-left space-y-6 animate-fade-in pb-20">
      
      {/* 1. BREADCRUMBS & BARS */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-xs text-brand-muted hover:text-brand-red font-bold uppercase cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back</span>
        </button>

        <span className="text-[10px] bg-brand-red/10 text-brand-red px-2 py-0.5 rounded font-extrabold uppercase tracking-wider">
          {article.category}
        </span>
      </div>

      {/* 2. TITLE BLOCK */}
      <div className="space-y-3">
        <h1 className="text-2xl md:text-4xl font-black text-brand-dark tracking-tight leading-tight">
          {article.title}
        </h1>
        <p className="text-xs md:text-sm text-brand-muted font-semibold leading-relaxed">
          {article.summary}
        </p>

        {/* Author / Date */}
        <div className="flex flex-wrap items-center gap-4 text-[10px] text-brand-muted font-bold pt-2 border-y border-brand-border py-3">
          <span>By <span className="text-brand-dark uppercase">{article.author}</span></span>
          <span className="hidden sm:inline">•</span>
          <span>Published: {article.date}</span>
          <span className="hidden sm:inline">•</span>
          <div className="flex items-center gap-1">
            <Clock size={11} />
            <span>{article.readTime}</span>
          </div>
        </div>
      </div>

      {/* 3. HERO IMAGE */}
      <div className="aspect-[16/9] w-full bg-brand-light rounded-3xl overflow-hidden shadow-premium">
        <img src={article.heroImage} alt={article.title} className="w-full h-full object-cover" />
      </div>

      {/* 4. DUAL LAYOUT: SHARING + CONTENT */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 relative">
        
        {/* Sticky Social Share Column (md: 1 col) */}
        <aside className="md:col-span-1 flex md:flex-col justify-start gap-3 items-center sticky top-24 h-fit border-b md:border-b-0 pb-4 md:pb-0 border-brand-border z-10 bg-white/95 md:bg-transparent py-2 md:py-0 w-full md:w-auto">
          <button 
            onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(article.title)}`)}
            className="p-2.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-600 hover:text-white rounded-full transition-all cursor-pointer"
            title="Share on WhatsApp"
          >
            <MessageCircle size={16} />
          </button>
          
          <button
            onClick={handleCopyLink}
            className={`p-2.5 border rounded-full transition-all cursor-pointer ${
              copiedLink ? 'bg-brand-red border-brand-red text-white' : 'bg-brand-light border-brand-border hover:bg-brand-red hover:text-white text-brand-dark'
            }`}
            title="Copy Article Link"
          >
            <Share2 size={16} />
          </button>
          {copiedLink && <span className="absolute -top-6 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-14 md:top-8 bg-brand-dark text-white text-[9px] px-2 py-0.5 rounded shadow whitespace-nowrap">Copied!</span>}
        </aside>

        {/* Content Paragraphs (md: 11 cols) */}
        <article className="md:col-span-11 space-y-5 text-sm md:text-base text-brand-dark/90 leading-relaxed font-semibold">
          {article.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </article>

      </div>

      {/* 5. RELATED VEHICLES CARDS */}
      {relatedVehiclesList.length > 0 && (
        <section className="pt-8 border-t border-brand-border space-y-4">
          <h3 className="font-extrabold text-sm text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles size={14} className="text-brand-red" />
            Related Vehicles Mentioned
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedVehiclesList.map((v) => (
              <Link
                key={v.id}
                to={`/${v.category}s/${v.slug}`}
                className="bg-brand-light border border-brand-border p-4 rounded-3xl flex items-center justify-between hover:border-brand-red transition-all shadow"
              >
                <div className="flex items-center gap-4 text-left">
                  <img src={v.image} alt={v.model} className="w-16 h-11 object-cover rounded shadow" />
                  <div className="text-xs">
                    <span className="font-extrabold text-brand-dark block">{v.brand} {v.model}</span>
                    <span className="text-brand-red font-extrabold block mt-0.5">₹{v.priceMin}L onwards</span>
                  </div>
                </div>
                <span className="text-[10px] text-brand-red font-bold uppercase tracking-wider flex items-center">
                  View Specs
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 6. RELATED ARTICLES GRID */}
      <section className="pt-8 border-t border-brand-border space-y-4">
        <h3 className="font-extrabold text-sm text-brand-dark uppercase tracking-wider">
          More from Octane Newsroom
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {otherArticles.map((t) => (
            <Link
              key={t.id}
              to={`/news/${t.slug}`}
              className="bg-white border border-brand-border rounded-3xl p-5 shadow-premium hover:border-brand-red hover:shadow-premium-hover transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="text-[9px] text-brand-red font-extrabold uppercase block mb-1">{t.category}</span>
                <h4 className="font-extrabold text-sm text-brand-dark group-hover:text-brand-red transition-colors line-clamp-2 leading-snug">
                  {t.title}
                </h4>
                <p className="text-[11px] text-brand-muted mt-1 line-clamp-2">{t.summary}</p>
              </div>
              <span className="text-[10px] text-brand-red font-bold uppercase mt-4 block hover:underline">
                Read Article →
              </span>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
};
