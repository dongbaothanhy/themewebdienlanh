import Image from "next/image";
import { CalendarIcon, ClockIcon, UserIcon } from "@heroicons/react/24/outline";

interface BlogPost {
    id: number;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    author: string;
    category: string;
    image: string;
}

const blogPosts: BlogPost[] = [
    {
        id: 1,
        title: "5 Dấu hiệu cần thay gas máy lạnh ngay lập tức",
        excerpt: "Máy lạnh không đủ lạnh, tiếng ồn bất thường hay hóa đơn tiền điện tăng cao? Đây có thể là những dấu hiệu cần thay gas máy lạnh...",
        date: "15/12/2024",
        readTime: "5 phút",
        author: "Kỹ thuật Điện Lạnh Thanh Tú",
        category: "Máy Lạnh",
        image: "/images/Trade/macbook.png"
    },
    {
        id: 2,
        title: "Hướng dẫn vệ sinh tủ lạnh đúng cách tại nhà",
        excerpt: "Vệ sinh tủ lạnh định kỳ không chỉ giúp tiết kiệm điện mà còn kéo dài tuổi thọ thiết bị. Cùng tìm hiểu cách vệ sinh hiệu quả...",
        date: "12/12/2024",
        readTime: "4 phút",
        author: "Kỹ thuật Điện Lạnh Thanh Tú",
        category: "Tủ Lạnh",
        image: "/images/Trade/macbook.png"
    },
    {
        id: 3,
        title: "Lợi ích của hệ thống nước nóng năng lượng mặt trời",
        excerpt: "Tiết kiệm đến 80% chi phí điện nước nóng hàng tháng với hệ thống năng lượng mặt trời. Đầu tư một lần, sử dụng cả đời...",
        date: "10/12/2024",
        readTime: "6 phút",
        author: "Kỹ thuật Điện Lạnh Thanh Tú",
        category: "Năng Lượng Mặt Trời",
        image: "/images/Trade/macbook.png"
    }
];

const Blog = () => {
    return (
        <div className="mx-auto max-w-7xl mt-48 mb-16 px-6 relative" id="blog-section">
            <div className="radial-bgone hidden lg:block"></div>

            {/* Header */}
            <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-5xl font-semibold text-gray-900 dark:text-offwhite mb-6">
                    Tin Tức & Kiến Thức <br /> Điện Lạnh
                </h2>
                <p className="lg:text-lg font-normal text-black dark:text-lightblue max-w-3xl mx-auto">
                    Cập nhật những kiến thức hữu ích về bảo trì, sử dụng thiết bị điện lạnh và các xu hướng công nghệ mới nhất
                </p>
            </div>

            {/* Blog Posts Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post) => (
                    <article key={post.id} className="bg-white dark:bg-blue rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 shadow-lg dark:shadow-none">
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
                            <p className="text-black dark:text-lightblue text-sm mb-4 line-clamp-3">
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

            {/* View More Button */}
            <div className="text-center mt-12">
                <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-500 transition-all">
                    Xem thêm bài viết
                </button>
            </div>
        </div>
    )
}

export default Blog;