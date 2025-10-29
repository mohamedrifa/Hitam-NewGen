import React from 'react';

const NewsCard = ({ src, alt, title, description }) => (
  <div className="relative w-full h-[200px] rounded-lg overflow-hidden transform transition duration-300 hover:scale-105">
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="w-full h-full object-cover rounded-lg"
    />
    <div className="absolute inset-0 bg-opacity-40 text-white p-3 flex flex-col justify-end rounded-lg bg-black/40">
      <p className="font-semibold text-sm">{title}</p>
      <p className="text-xs leading-tight">{description}</p>
    </div>
  </div>
);

export default NewsCard;
