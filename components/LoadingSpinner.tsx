import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center w-full">
      <div className="w-12 h-12 border-2 border-gray-200 border-t-[#1A1A1A] rounded-full animate-spin mb-6"></div>
      <p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-400">
        Loading Collection
      </p>
    </div>
  );
};

export default LoadingSpinner;
