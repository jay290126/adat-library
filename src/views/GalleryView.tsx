/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn, Eye, Sparkles } from 'lucide-react';

export default function GalleryView() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Study' | 'Amenities' | 'Infrastructure'>('All');

  const galleryItems = [
    { title: 'Library Interior', category: 'Infrastructure', desc: 'Symmetric, spacious aisles featuring aesthetic soundproofing.', img: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800' },
    { title: 'Reading Hall', category: 'Study', desc: 'Fully air-conditioned ambient hall with soft overhead lighting.', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800' },
    { title: 'Study Cabin', category: 'Study', desc: 'Spacious individual focus desk with charging panel.', img: 'https://images.unsplash.com/photo-1513258496099-48168024addd?w=800' },
    { title: 'AC Reading Room', category: 'Study', desc: 'Clean temperature-controlled area with comfortable sitting layouts.', img: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800' },
    { title: 'Bookshelf Section', category: 'Infrastructure', desc: 'Stocked reference materials, newspapers, and competitive guides.', img: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800' },
    { title: 'Computer Area', category: 'Amenities', desc: 'A dedicated terminal zone for fast mock test paper access.', img: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=800' },
    { title: 'Reserved Parking', category: 'Amenities', desc: 'Ample CCTV guarded parking space for 2-wheelers.', img: 'https://images.unsplash.com/photo-1506521788701-1e13a4e83c2a?w=800' },
    { title: 'Filtered RO Water', category: 'Amenities', desc: 'Hygenic RO filtered drinking water dispenser with hot/cold options.', img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800' },
    { title: 'Personal Lockers', category: 'Amenities', desc: 'High-security metallic lockers to secure books overnight.', img: 'https://images.unsplash.com/photo-1559828589-4a7272edd49e?w=800' },
    { title: 'Washrooms', category: 'Amenities', desc: 'Clean, sanitized, and separately maintained washrooms.', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800' },
    { title: 'Silent Zone', category: 'Study', desc: 'Absolute soundproof cabins for extreme high-focus sessions.', img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800' },
    { title: 'Discussion Room', category: 'Infrastructure', desc: 'A collaborative hall for active group study or mock discussions.', img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800' },
  ];

  const filteredItems = galleryItems.filter(
    (item) => activeFilter === 'All' || item.category === activeFilter
  );

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-900/30 mb-4">
            <ImageIcon className="h-4.5 w-4.5" /> Virtual Infrastructure Tour
          </span>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Our Premium Layout</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Review our silent cabins, reading tables, and hygienic amenities prior to reservation.</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {(['All', 'Study', 'Amenities', 'Infrastructure'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeFilter === filter
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 border border-slate-100 dark:border-slate-850'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-sm overflow-hidden group cursor-pointer hover:shadow-md transition-all relative"
              onClick={() => setSelectedImage(item.img)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white z-10">
                  <span className="flex items-center gap-1.5 bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-md font-bold text-xs">
                    <ZoomIn className="h-4 w-4" /> View HD
                  </span>
                </div>
                <span className="absolute top-3 left-3 bg-indigo-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-full shadow-sm z-10">
                  {item.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1.5 flex items-center gap-1">
                  {item.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl max-h-full relative overflow-hidden rounded-2xl">
            <img src={selectedImage} alt="Preview" className="max-w-full max-h-[80vh] object-contain rounded-xl" />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full backdrop-blur-sm font-bold cursor-pointer transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
