'use client'
import { useState, useEffect } from 'react';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon,
  EyeIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: string;
  publishedAt: string;
  status: 'draft' | 'published';
  seoTitle: string;
  seoDescription: string;
  tags: string[];
}

export default function BlogEditor() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // TODO(stagewise): Replace with real API calls
  useEffect(() => {
    // Mock data
    const mockPosts: BlogPost[] = [
      {
        id: '1',
        title: 'Cách bảo dưỡng điều hòa hiệu quả',
        slug: 'cach-bao-duong-dieu-hoa-hieu-qua',
        excerpt: 'Hướng dẫn chi tiết cách bảo dưỡng điều hòa để kéo dài tuổi thọ và tiết kiệm điện năng.',
        content: 'Nội dung chi tiết về bảo dưỡng điều hòa...',
        featuredImage: '/images/blog/dieu-hoa-bao-duong.jpg',
        author: 'Thanh Tú',
        publishedAt: '2024-01-15',
        status: 'published',
        seoTitle: 'Cách bảo dưỡng điều hòa hiệu quả - Điện Lạnh Thanh Tú',
        seoDescription: 'Hướng dẫn chi tiết cách bảo dưỡng điều hòa để kéo dài tuổi thọ và tiết kiệm điện năng.',
        tags: ['điều hòa', 'bảo dưỡng', 'tiết kiệm điện']
      },
      {
        id: '2',
        title: 'Lợi ích của nước nóng năng lượng mặt trời',
        slug: 'loi-ich-nuoc-nong-nang-luong-mat-troi',
        excerpt: 'Tìm hiểu về những lợi ích tuyệt vời của hệ thống nước nóng năng lượng mặt trời.',
        content: 'Nội dung về nước nóng năng lượng mặt trời...',
        featuredImage: '/images/blog/nuoc-nong-mat-troi.jpg',
        author: 'Thanh Tú',
        publishedAt: '2024-01-10',
        status: 'published',
        seoTitle: 'Lợi ích của nước nóng năng lượng mặt trời',
        seoDescription: 'Tìm hiểu về những lợi ích tuyệt vời của hệ thống nước nóng năng lượng mặt trời.',
        tags: ['nước nóng', 'năng lượng mặt trời', 'tiết kiệm']
      }
    ];
    setPosts(mockPosts);
  }, []);

  const handleCreateNew = () => {
    const newPost: BlogPost = {
      id: Date.now().toString(),
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      featuredImage: '',
      author: 'Thanh Tú',
      publishedAt: new Date().toISOString().split('T')[0],
      status: 'draft',
      seoTitle: '',
      seoDescription: '',
      tags: []
    };
    setSelectedPost(newPost);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleEdit = (post: BlogPost) => {
    setSelectedPost(post);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = (postId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
      setPosts(posts.filter(p => p.id !== postId));
    }
  };

  const handleSave = (post: BlogPost) => {
    if (posts.find(p => p.id === post.id)) {
      setPosts(posts.map(p => p.id === post.id ? post : p));
    } else {
      setPosts([...posts, post]);
    }
    setShowForm(false);
    setSelectedPost(null);
    setIsEditing(false);
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  if (showForm && selectedPost) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {isEditing ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
            </h2>
            <button
              onClick={() => setShowForm(false)}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Hủy
            </button>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            handleSave(selectedPost);
          }}>
            <div className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tiêu đề
                </label>
                <input
                  type="text"
                  value={selectedPost.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setSelectedPost({
                      ...selectedPost,
                      title,
                      slug: generateSlug(title),
                      seoTitle: title
                    });
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>

              {/* Slug */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Slug (URL)
                </label>
                <input
                  type="text"
                  value={selectedPost.slug}
                  onChange={(e) => setSelectedPost({...selectedPost, slug: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tóm tắt
                </label>
                <textarea
                  value={selectedPost.excerpt}
                  onChange={(e) => setSelectedPost({...selectedPost, excerpt: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Content */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nội dung
                </label>
                <textarea
                  value={selectedPost.content}
                  onChange={(e) => setSelectedPost({...selectedPost, content: e.target.value})}
                  rows={10}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>

              {/* Featured Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ảnh đại diện
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="text"
                    value={selectedPost.featuredImage}
                    onChange={(e) => setSelectedPost({...selectedPost, featuredImage: e.target.value})}
                    placeholder="URL ảnh hoặc đường dẫn"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 flex items-center"
                  >
                    <PhotoIcon className="h-5 w-5 mr-2" />
                    Upload
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags (phân cách bằng dấu phẩy)
                </label>
                <input
                  type="text"
                  value={selectedPost.tags.join(', ')}
                  onChange={(e) => setSelectedPost({
                    ...selectedPost, 
                    tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* SEO */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">SEO Settings</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      SEO Title
                    </label>
                    <input
                      type="text"
                      value={selectedPost.seoTitle}
                      onChange={(e) => setSelectedPost({...selectedPost, seoTitle: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      SEO Description
                    </label>
                    <textarea
                      value={selectedPost.seoDescription}
                      onChange={(e) => setSelectedPost({...selectedPost, seoDescription: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Trạng thái
                </label>
                <select
                  value={selectedPost.status}
                  onChange={(e) => setSelectedPost({...selectedPost, status: e.target.value as 'draft' | 'published'})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="draft">Bản nháp</option>
                  <option value="published">Đã xuất bản</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-8">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-md hover:from-purple-600 hover:to-blue-600"
              >
                Lưu bài viết
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý Blog</h1>
        <button
          onClick={handleCreateNew}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-md hover:from-purple-600 hover:to-blue-600 flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Tạo bài viết mới
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bài viết
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày xuất bản
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {post.featuredImage && (
                        <div className="flex-shrink-0 h-12 w-12">
                          <img
                            className="h-12 w-12 rounded object-cover"
                            src={post.featuredImage}
                            alt={post.title}
                          />
                        </div>
                      )}
                      <div className={post.featuredImage ? "ml-4" : ""}>
                        <div className="text-sm font-medium text-gray-900">
                          {post.title}
                        </div>
                        <div className="text-sm text-gray-500">
                          {post.excerpt}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      post.status === 'published' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {post.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(post.publishedAt).toLocaleDateString('vi-VN')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(post)}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        <PencilIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => window.open(`/blog/${post.slug}`, '_blank')}
                        className="text-green-600 hover:text-green-900"
                      >
                        <EyeIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}