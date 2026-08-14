import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className }) => {
  return (
    <div className={`animate-pulse bg-brand-border rounded-lg ${className}`}></div>
  );
};

export const VehicleCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white border border-brand-border rounded-2xl overflow-hidden p-4 space-y-4 shadow-premium">
      <Skeleton className="w-full h-40" />
      <div className="space-y-2">
        <Skeleton className="w-1/3 h-4" />
        <Skeleton className="w-2/3 h-6" />
        <Skeleton className="w-1/2 h-5" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="w-1/2 h-4" />
        <Skeleton className="w-1/2 h-4" />
      </div>
      <div className="pt-2">
        <Skeleton className="w-full h-9 rounded-xl" />
      </div>
    </div>
  );
};

export const NewsCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white border border-brand-border rounded-2xl overflow-hidden p-4 flex gap-4 shadow-premium">
      <Skeleton className="w-24 h-20 md:w-32 md:h-24 flex-shrink-0" />
      <div className="flex-1 space-y-2.5 py-1">
        <Skeleton className="w-16 h-3" />
        <Skeleton className="w-full h-4" />
        <Skeleton className="w-5/6 h-4" />
        <Skeleton className="w-1/2 h-3" />
      </div>
    </div>
  );
};
