import React from 'react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../types';
import WatermarkedImage from './WatermarkedImage';
import { BookOpenIcon } from './Icons';

const generatePexelsSrcSet = (baseUrl: string) => {
    if (!baseUrl || !baseUrl.includes('pexels.com')) {
        return {};
    }
    try {
        const url = new URL(baseUrl);
        const base = `${url.protocol}//${url.host}${url.pathname}`;
        const originalParams = new URLSearchParams(url.search);
        originalParams.delete('w');
        originalParams.delete('h');

        const widths = [400, 600, 800];
        const srcset = widths.map(w => {
            const params = new URLSearchParams(originalParams);
            params.set('w', w.toString());
            params.set('h', Math.round(w * (3 / 4)).toString()); // for aspect-[4/3]
            return `${base}?${params.toString()} ${w}w`;
        }).join(', ');

        return { srcSet: srcset };
    } catch (e) {
        console.error("Invalid URL for srcset generation:", baseUrl, e);
        return {};
    }
};

const FeaturedArticleCard: React.FC<{ post: BlogPost }> = ({ post }) => {
  return (
    <Link
      to={`/blog/${post.id}`}
      className="group relative block bg-alaiz-gray rounded-lg overflow-hidden shadow-lg aspect-[4/3]"
    >
      <WatermarkedImage
        src={post.imageUrl}
        {...generatePexelsSrcSet(post.imageUrl)}
        sizes="(min-width: 1024px) 304px, (min-width: 768px) 344px, calc(100vw - 48px)"
        alt={post.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
        decoding="async"
      />
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

      {/* Title at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white transition-opacity duration-300 group-hover:opacity-0">
        <h3 className="font-playfair font-bold text-xl md:text-2xl leading-tight text-alaiz-gold-light">{post.title}</h3>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
        <BookOpenIcon className="w-12 h-12 text-alaiz-gold mb-4" />
        <span className="font-bold text-lg text-alaiz-gold border-2 border-alaiz-gold px-4 py-2 rounded-full">Lire l'article</span>
      </div>
    </Link>
  );
};

export default FeaturedArticleCard;