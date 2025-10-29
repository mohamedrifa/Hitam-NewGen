import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';

function FeaturedPressMentions() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const limit = 9;

  useEffect(() => {
    fetchBlogs(1, true); // initial fetch
  }, []);

  const fetchBlogs = async (pageNumber = 1, replace = false) => {
    setLoading(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await axios.get(`${API_URL}/blogs`, {
        params: {
          page: pageNumber,
          limit,
          status: 'published',
          website_code: 'hitam-newgen'
        }
      });

      const fetched = response.data.blogs || [];
      const count = response.data.totalCount || 0;

      if (replace) {
        setBlogs(fetched);
      } else {
        setBlogs((prev) => [...prev, ...fetched]);
      }

      setTotalCount(count);
      setPage(pageNumber);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    fetchBlogs(page + 1);
  };

  return (
    <div className="min-h-screen bg-no-repeat bg-cover bg-center" style={{ backgroundImage: "url('Frame/Frame-bl.png')" }}>
      <div className="text-center py-12">
        <h2 className="text-sm font-semibold text-gray-700">Latest Articles</h2>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Featured Press Mentions</h1>
      </div>

      <div className="max-w-6xl mx-auto px-2 pb-10">
        {loading && page === 1 ? (
          <div className="text-center py-20 text-gray-600 text-lg font-semibold animate-pulse">
            Loading articles...
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-20 text-gray-600">No articles found.</div>
        ) : (
          <React.Fragment>
            {/* Desktop View */}
            <div className="hidden sm:block">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogs.map((card, index) => (
                  <motion.div
                    key={card._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <Link
                      to={`/blogs/${card.slug}`}
                      className="rounded-xl overflow-hidden shadow-sm border border-[#4A8402] bg-gradient-to-tl from-[#EFF4E3]/50 to-[#CFE39E]/50 hover:shadow-lg transition duration-300 block h-full flex-col"
                    >
                      <img src={card.cover_image_url} alt="Article" className="w-full h-48 object-cover" />
                      <div className="p-6 flex-1 flex flex-col">
                        <h2 className="text-md font-bold text-black mb-2">{card.title}</h2>
                        <p className="text-sm text-black line-clamp-3 flex-grow">{card.content?.slice(0, 100)}...</p>
                      </div>
                      <div className="flex justify-between items-center px-6 py-4 bg-white/40 text-sm mt-auto">
                        <span className="text-black font-medium">{new Date(card.created_at).toLocaleDateString()}</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

            </div>

            {/* Mobile View */}
            <div className="sm:hidden pb-6">
              <div className="overflow-x-auto hide-scrollbar mb-4">
                <div className="flex gap-4 py-2">
                  {blogs.filter((_, i) => i % 2 === 0).map((card, index) => (
                    <motion.div
                      key={card._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Link
                        to={`/blogs/${card.slug}`}
                        className="w-[300px] rounded-xl overflow-hidden shadow-md border border-[#4A8402] bg-gradient-to-tl from-[#EFF4E3]/50 to-[#CFE39E]/50 hover:shadow-lg transition duration-300 block"
                      >
                        <img src={card.cover_image_url} alt="Article" className="w-full h-36 object-cover" />
                        <div className="p-3">
                          <h2 className="text-sm font-bold text-black line-clamp-2">{card.title}</h2>
                          <p className="text-xs text-black mt-1 line-clamp-3">{card.content?.slice(0, 80)}...</p>
                        </div>
                        <div className="flex justify-between items-center px-3 py-2 bg-white/40 text-xs">
                          <span className="text-black">{new Date(card.created_at).toLocaleDateString()}</span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="overflow-x-auto hide-scrollbar">
                <div className="flex gap-4 py-2">
                  {blogs.filter((_, i) => i % 2 === 1).map((card, index) => (
                    <motion.div
                      key={card._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Link
                        to={`/blogs/${card.slug}`}
                        className="w-[300px] rounded-xl overflow-hidden shadow-md border border-[#4A8402] bg-gradient-to-tl from-[#EFF4E3]/50 to-[#CFE39E]/50 hover:shadow-lg transition duration-300 block"
                      >
                        <img src={card.cover_image_url} alt="Article" className="w-full h-36 object-cover" />
                        <div className="p-3">
                          <h2 className="text-sm font-bold text-black line-clamp-2">{card.title}</h2>
                          <p className="text-xs text-black mt-1 line-clamp-3">{card.content?.slice(0, 80)}...</p>
                        </div>
                        <div className="flex justify-between items-center px-3 py-2 bg-white/40 text-xs">
                          <span className="text-black">{new Date(card.created_at).toLocaleDateString()}</span>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>



            {/* Load More Button */}
            {blogs.length < totalCount && (
              <div className="flex justify-center py-10">
                <button
                  onClick={handleLoadMore}
                  disabled={loading}
                  className="px-6 py-2 bg-green-700 text-white rounded-full hover:bg-green-800 disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </React.Fragment>
        )}
      </div>

      {/* Hide scrollbar on mobile scroll list */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

export default FeaturedPressMentions;
