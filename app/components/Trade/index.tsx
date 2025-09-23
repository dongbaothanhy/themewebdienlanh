"use client";

import { CalendarIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';
import { useHomeContent } from '../HomeContentProvider';

const Blog = () => {
  const { content } = useHomeContent();
  const posts = content.blogPosts;

  return (
    <div className="mx-auto max-w-7xl mt-48 mb-16 px-6 relative" id="blog-section">
      <div className="radial-bgone hidden lg:block"></div>

      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-5xl font-semibold text-gray-900 dark:text-offwhite mb-6">
          Tin Tức &amp; Kiến Thức <br /> Điện Lạnh
        </h2>
        <p className="lg:text-lg font-normal text-black dark:text-lightblue max-w-3xl mx-auto">
          Cập nhật những kiến thức hữu ích về bảo trì, sử dụng thiết bị điện lạnh và các xu hướng công nghệ mới nhất
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white dark:bg-blue rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 shadow-lg dark:shadow-none"
          >
            <div className="relative h-48 bg-gradient-to-r from-purple-500 to-blue-500">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-2">📱</div>
                  <p className="text-sm opacity-80">Hình ảnh minh họa</p>
                </div>
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {post.category}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-gray-900 dark:text-offwhite text-xl font-semibold mb-3 line-clamp-2 hover:text-purple-600 dark:hover:text-purple-300 cursor-pointer">
                {post.title}
              </h3>
              <p className="text-black dark:text-lightblue text-sm mb-4 line-clamp-3" style={{ whiteSpace: 'pre-line' }}>
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between text-xs text-black dark:text-bluish">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <CalendarIcon className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ClockIcon className="h-4 w-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                <div className="flex items-center gap-2">
                  <UserIcon className="h-4 w-4 text-black dark:text-bluish" />
                  <span className="text-xs text-black dark:text-bluish">{post.author}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center mt-12">
        <a className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-500 transition-all" href="#contact-section">
          Xem thêm bài viết
        </a>
      </div>
    </div>
  );
};

export default Blog;
