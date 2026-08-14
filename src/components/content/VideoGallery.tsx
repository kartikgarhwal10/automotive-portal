import React, { useState } from 'react';
import { Play, Clock } from 'lucide-react';

interface VideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  views: string;
  author: string;
}

const mockVideos: VideoItem[] = [
  {
    id: 'vid-1',
    title: '2026 Tata Curvv EV India Review: Range Test & High-Speed Highway Performance',
    category: 'Reviews',
    duration: '11:45',
    thumbnail: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    views: '124K views',
    author: 'Siddharth Vinayak Patankar'
  },
  {
    id: 'vid-2',
    title: 'Hyundai Creta CVT vs Tata Nexon DCT: Ultimate Automatic Compact SUV Comparison',
    category: 'Comparisons',
    duration: '18:20',
    thumbnail: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    views: '89K views',
    author: 'Cyrus Dhabhar'
  },
  {
    id: 'vid-3',
    title: 'Royal Enfield Classic 350 J-Series Exhaust Sound & Highway Ride Walkaround',
    category: 'Walkaround',
    duration: '6:15',
    thumbnail: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
    views: '240K views',
    author: 'Kranti Sambhav'
  },
  {
    id: 'vid-4',
    title: 'KTM Duke 390 Gen 3 Track Day Test: Can You Ride It Daily in Bumper Traffic?',
    category: 'Reviews',
    duration: '14:10',
    thumbnail: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
    views: '67K views',
    author: 'Aditya Chatterjee'
  }
];

export const VideoGallery: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<VideoItem>(mockVideos[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVideoSelect = (video: VideoItem) => {
    setActiveVideo(video);
    setIsPlaying(false);
  };

  return (
    <div className="bg-brand-dark text-white rounded-3xl p-6 md:p-8 select-none border border-white/10 shadow-premium">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[10px] bg-brand-red text-white px-2 py-0.5 rounded font-extrabold uppercase tracking-wider block w-fit mb-2">
            Watch the latest
          </span>
          <h3 className="font-extrabold text-xl md:text-2xl text-white tracking-tight">
            Expert Video Reviews & Walkarounds
          </h3>
        </div>
        
        {/* Categories filters */}
        <div className="flex gap-2 text-xs font-bold text-white/60">
          <button className="px-4 py-1.5 rounded-full bg-white/10 text-white cursor-pointer hover:bg-white/20">All</button>
          <button className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white cursor-pointer">Reviews</button>
          <button className="px-4 py-1.5 rounded-full hover:bg-white/10 hover:text-white cursor-pointer">Comparisons</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Main Display Player */}
        <div className="lg:col-span-2 flex flex-col justify-between">
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-black/40 group border border-white/10">
            {isPlaying ? (
              // Simulated Player Screen
              <div className="absolute inset-0 bg-brand-dark flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                <div className="w-12 h-12 rounded-full border-4 border-t-brand-red border-white/20 animate-spin mb-4"></div>
                <h4 className="font-bold text-sm">Streaming review from AG Octane CDN</h4>
                <p className="text-[11px] text-white/50 mt-1">High-definition automotive video preview active...</p>
                <button 
                  onClick={() => setIsPlaying(false)}
                  className="mt-6 text-xs text-brand-red font-bold hover:underline cursor-pointer"
                >
                  Stop Video
                </button>
              </div>
            ) : (
              <>
                <img
                  src={activeVideo.thumbnail}
                  alt={activeVideo.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 opacity-80"
                />
                
                {/* Center Play Button Overlay */}
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 m-auto w-16 h-16 bg-brand-red text-white flex items-center justify-center rounded-full shadow-lg transform group-hover:scale-110 transition-all cursor-pointer z-10 hover:bg-brand-red-hover"
                >
                  <Play size={26} className="fill-white translate-x-0.5" />
                </button>

                {/* Duration Tag */}
                <span className="absolute bottom-4 right-4 bg-brand-dark/90 px-2.5 py-1 rounded text-[10px] font-extrabold flex items-center gap-1">
                  <Clock size={11} />
                  <span>{activeVideo.duration}</span>
                </span>

                <span className="absolute top-4 left-4 bg-brand-red text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded tracking-wider shadow-md">
                  {activeVideo.category}
                </span>
              </>
            )}
          </div>

          <div className="mt-4 text-left">
            <h4 className="font-extrabold text-base md:text-lg leading-snug line-clamp-2">
              {activeVideo.title}
            </h4>
            <div className="flex items-center gap-4 text-xs text-white/60 font-bold mt-2">
              <span>{activeVideo.views}</span>
              <span>•</span>
              <span>By {activeVideo.author}</span>
            </div>
          </div>
        </div>

        {/* Sidebar Playlist */}
        <div className="flex flex-col gap-3 max-h-[360px] md:max-h-none overflow-y-auto lg:overflow-y-visible pr-1">
          {mockVideos.map((video) => (
            <button
              key={video.id}
              onClick={() => handleVideoSelect(video)}
              className={`w-full p-2.5 rounded-xl border transition-all text-left flex gap-3 cursor-pointer ${
                activeVideo.id === video.id
                  ? 'bg-white/15 border-brand-red'
                  : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
              }`}
            >
              {/* Image box */}
              <div className="w-20 aspect-[16/10] rounded-lg overflow-hidden bg-brand-dark flex-shrink-0 relative">
                <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <Play size={10} className="fill-white text-white" />
                </div>
              </div>

              {/* Description */}
              <div className="flex-1 flex flex-col justify-between py-0.5 leading-tight">
                <span className="text-[9px] font-extrabold text-brand-red uppercase tracking-wider block">
                  {video.category}
                </span>
                <span className="font-extrabold text-xs text-white line-clamp-2 mt-0.5">
                  {video.title}
                </span>
                <span className="text-[10px] text-white/40 font-semibold block mt-1.5">
                  {video.duration} • {video.views}
                </span>
              </div>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};
