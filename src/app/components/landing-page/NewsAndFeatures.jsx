import React, { useEffect, useState } from 'react';
import NewsCard from './NewsCard';
import axios from 'axios';
import { Link } from 'react-router-dom';


const NewsAndFeatures = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  async function fetchBlogs() {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await axios.get(`${API_URL}/blogs`, {
        params: {
          page: 1,
          limit: 4,
          status: "published",
          website_code: "hitam-newgen",
        },
      });
      setBlogs(response.data.blogs);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

   if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-500" />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden mt-4 md:mt-10">
      {/* <div className="absolute size-60 bg-green-500 rounded-full" /> */}
      <div className="absolute size-60 right-0 bottom-0 bg-yellow-500 rounded-full" />
     
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-gray-500">Explore More</p>
          <h2 className="text-4xl font-semibold text-black">Blogs and Features</h2>
          <p className="text-gray-600 max-w-3xl mx-auto mt-2 text-sm">
            Discover the latest highlights on our legal, IT, and quality-driven service offerings.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-green-600/10 p-10 rounded-3xl backdrop-blur-2xl">
          {/* Blog Cards */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {blogs.slice(0, 2).map((blog, index) => (
                <div key={index} className="rounded-xl">
                  <NewsCard
                    src={blog.cover_image_url}
                    alt={blog.slug}
                    title={blog.title}
                    description={
                      typeof blog.content === "string"
                        ? blog.content.slice(0, 100) + (blog.content.length > 100 ? "..." : "")
                        : ""
                    }
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {blogs.slice(2, 4).map((blog, index) => (
                <div key={index} className="rounded-xl">
                  <NewsCard
                    src={blog.cover_image_url}
                    alt={blog.slug}
                    title={blog.title}
                    description={
                      blog.content?.slice(0, 30) + (blog.content?.length > 30 ? "..." : "")
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Side Big Card */}
          <div className="h-[460px] hidden md:block relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://ik.imagekit.io/iufkpclvp/HItam%20Newgen/8cfceb17b429e97c8dddfcc11b89b3d52d760894.jpg"
              alt="Side News"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3">
              <span className="text-white text-xl font-bold">News</span>
            </div>
          </div>
        </div>

        {/* Button */}
        <div className="text-center mt-10">
          <Link
            to="/insights"
            className="bg-green-700 text-white border border-green-500 px-6 py-4 rounded-lg font-semibold hover:bg-green-900 transition shadow-md"
          >
            View More <span className="ml-1">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsAndFeatures;
