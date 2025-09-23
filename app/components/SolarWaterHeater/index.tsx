"use client"
import Image from 'next/image';
import { CheckCircleIcon, WrenchScrewdriverIcon, ShieldCheckIcon, ClockIcon, PhoneIcon, HomeIcon, SunIcon } from '@heroicons/react/24/outline';

interface Service {
    icon: React.ComponentType<any>;
    title: string;
    description: string;
    price: string;
    features: string[];
}

interface PriceItem {
    service: string;
    price: string;
    note?: string;
}

const services: Service[] = [
    {
        icon: SunIcon,
        title: "Lắp đặt hệ thống năng lượng mặt trời",
        description: "Lắp đặt hệ thống nước nóng năng lượng mặt trời hoàn chỉnh cho gia đình",
        price: "Từ 8.500.000đ",
        features: ["Khảo sát miễn phí", "Thiết kế theo nhu cầu", "Bảo hành 5-10 năm", "Lắp đặt chuyên nghiệp"]
    },
    {
        icon: WrenchScrewdriverIcon,
        title: "Sửa chữa hệ thống năng lượng mặt trời",
        description: "Sửa chữa các lỗi không nóng, rò rỉ, hỏng cảm biến nhiệt độ",
        price: "Từ 200.000đ",
        features: ["Kiểm tra miễn phí", "Thay linh kiện chính hãng", "Bảo hành 6 tháng", "Hỗ trợ 24/7"]
    },
    {
        icon: ShieldCheckIcon,
        title: "Bảo trì định kỳ",
        description: "Vệ sinh, kiểm tra và bảo trì hệ thống định kỳ để đảm bảo hiệu suất",
        price: "Từ 300.000đ",
        features: ["Vệ sinh tấm thu nhiệt", "Kiểm tra đường ống", "Thay dầu truyền nhiệt", "Báo cáo tình trạng"]
    }
];

const priceList: PriceItem[] = [
    { service: "Hệ thống năng lượng mặt trời 200L", price: "8.500.000đ", note: "Bao gồm tấm thu + bồn chứa + phụ kiện" },
    { service: "Hệ thống năng lượng mặt trời 300L", price: "12.000.000đ", note: "Phù hợp gia đình 4-6 người" },
    { service: "Hệ thống năng lượng mặt trời 500L", price: "18.000.000đ", note: "Phù hợp gia đình đông người" },
    { service: "Thay tấm thu nhiệt mới", price: "2.500.000đ", note: "Tấm thu chính hãng + công lắp đặt" },
    { service: "Sửa chữa không nóng nước", price: "300.000đ", note: "Chưa bao gồm phụ tùng thay thế" },
    { service: "Thay cảm biến nhiệt độ", price: "450.000đ", note: "Cảm biến chính hãng + công thay" },
    { service: "Vệ sinh hệ thống định kỳ", price: "300.000đ", note: "Vệ sinh tấm thu + kiểm tra đường ống" },
    { service: "Thay dầu truyền nhiệt", price: "800.000đ", note: "Dầu chất lượng cao + công thay" }
];

const SolarWaterHeaterServices = () => {
    return (
        <div className="bg-white dark:bg-navyblue min-h-screen">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                            Dịch Vụ Nước Nóng Năng Lượng Mặt Trời
                        </h1>
                        <p className="text-xl lg:text-2xl mb-8 opacity-90">
                            Lắp đặt, sửa chữa, bảo trì hệ thống nước nóng năng lượng mặt trời tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="navbutton text-white px-8 py-4 rounded-lg font-semibold text-lg">
                                Đặt Lịch Ngay
                            </button>
                            <button className="navbutton text-white px-8 py-4 rounded-lg font-semibold text-lg">
                                Báo giá miễn phí
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Services Section */}
            <div className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-6">
                            Dịch Vụ Năng Lượng Mặt Trời
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish max-w-3xl mx-auto">
                            Điện Lạnh Thanh Tú cung cấp đầy đủ các dịch vụ hệ thống nước nóng năng lượng mặt trời tại Phường Bình Phước, Phường Đồng Xoài, Phường Đồng Phú, Phường Thuận Phú, Xã Đồng Tiến và các khu vực lân cận
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-white dark:bg-blue p-8 rounded-2xl hover:transform hover:scale-105 transition-all duration-300 shadow-lg dark:shadow-none">
                                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                                    <service.icon className="h-8 w-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-offwhite mb-4">{service.title}</h3>
                                <p className="text-gray-700 dark:text-bluish mb-4">{service.description}</p>
                                <div className="text-2xl font-bold text-green mb-6">{service.price}</div>
                                <ul className="space-y-2">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-gray-600 dark:text-lightblue">
                                            <CheckCircleIcon className="h-5 w-5 text-green" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Price List Section */}
            <div className="py-20 px-6 bg-gray-100 dark:bg-darkblue">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-6">
                            Bảng Giá Hệ Thống Năng Lượng Mặt Trời
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish">
                            Giá cả minh bạch, cạnh tranh - Báo giá chính xác sau khi khảo sát
                        </p>
                    </div>

                    <div className="bg-white dark:bg-blue rounded-2xl overflow-hidden shadow-lg dark:shadow-none">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-orange-500 to-yellow-500">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-white font-semibold">Dịch vụ</th>
                                        <th className="px-6 py-4 text-center text-white font-semibold">Giá</th>
                                        <th className="px-6 py-4 text-left text-white font-semibold">Ghi chú</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {priceList.map((item, index) => (
                                        <tr key={index} className="border-b border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-navyblue transition-colors">
                                            <td className="px-6 py-4 text-gray-900 dark:text-offwhite font-medium">{item.service}</td>
                                            <td className="px-6 py-4 text-center text-green font-bold text-lg">{item.price}</td>
                                            <td className="px-6 py-4 text-gray-600 dark:text-bluish text-sm">{item.note}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Benefits Section */}
            <div className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-6">
                            Lợi Ích Của Năng Lượng Mặt Trời
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish">
                            Tiết kiệm chi phí, thân thiện môi trường và bền vững
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: "💰",
                                title: "Tiết kiệm điện",
                                description: "Giảm 60-80% hóa đơn điện hàng tháng"
                            },
                            {
                                icon: "🌱",
                                title: "Thân thiện môi trường",
                                description: "Sử dụng năng lượng sạch, không gây ô nhiễm"
                            },
                            {
                                icon: "⏰",
                                title: "Bền vững",
                                description: "Tuổi thọ 15-20 năm, ít bảo trì"
                            },
                            {
                                icon: "🏠",
                                title: "Nước nóng liên tục",
                                description: "Đảm bảo nước nóng 24/7 cho gia đình"
                            }
                        ].map((benefit, index) => (
                            <div key={index} className="text-center bg-blue p-6 rounded-xl">
                                <div className="text-4xl mb-4">{benefit.icon}</div>
                                <h3 className="text-xl font-bold text-offwhite mb-2">{benefit.title}</h3>
                                <p className="text-bluish text-sm">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Service Areas Section */}
            <div className="py-20 px-6 bg-gray-100 dark:bg-darkblue">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-offwhite mb-6">
                            Khu Vực Phục Vụ Năng Lượng Mặt Trời
                        </h2>
                        <p className="text-lg text-bluish">
                            Điện Lạnh Thanh Tú phục vụ lắp đặt hệ thống năng lượng mặt trời tại các khu vực sau ở Tỉnh Đồng Nai
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                area: "Phường Bình Phước",
                                description: "Khu vực trụ sở chính - phục vụ 24/7",
                                services: ["Lắp đặt hệ thống hoàn chỉnh", "Khảo sát miễn phí", "Bảo trì định kỳ", "Hỗ trợ kỹ thuật"]
                            },
                            {
                                area: "Phường Đồng Xoài",
                                description: "Phục vụ nhanh chóng trong ngày",
                                services: ["Sửa chữa hệ thống", "Thay linh kiện", "Vệ sinh tấm thu", "Kiểm tra miễn phí"]
                            },
                            {
                                area: "Phường Đồng Phú",
                                description: "Dịch vụ tận nơi chuyên nghiệp",
                                services: ["Lắp đặt mới", "Nâng cấp hệ thống", "Sửa chữa tại nhà", "Tư vấn kỹ thuật"]
                            },
                            {
                                area: "Phường Thuận Phú",
                                description: "Hỗ trợ kỹ thuật chuyên sâu",
                                services: ["Bảo trì hệ thống", "Thay dầu truyền nhiệt", "Sửa rò rỉ", "Bảo hành dài hạn"]
                            },
                            {
                                area: "Xã Đồng Tiến",
                                description: "Mở rộng phục vụ khu vực nông thôn",
                                services: ["Lắp đặt tại nhà dân", "Hướng dẫn sử dụng", "Bảo trì định kỳ", "Hỗ trợ kỹ thuật"]
                            },
                            {
                                area: "Các khu vực lân cận",
                                description: "Mở rộng dịch vụ toàn Tỉnh Đồng Nai",
                                services: ["Khảo sát miễn phí", "Báo giá tận nơi", "Dịch vụ khẩn cấp", "Hỗ trợ 24/7"]
                            }
                        ].map((location, index) => (
                            <div key={index} className="bg-white dark:bg-blue p-6 rounded-xl shadow-lg dark:shadow-none">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-offwhite mb-2">{location.area}</h3>
                                <p className="text-gray-600 dark:text-bluish mb-4 text-sm">{location.description}</p>
                                <ul className="space-y-2">
                                    {location.services.map((service, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-gray-600 dark:text-lightblue text-sm">
                                            <CheckCircleIcon className="h-4 w-4 text-green flex-shrink-0" />
                                            {service}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-8">
                                Tại Sao Chọn Dịch Vụ Năng Lượng Mặt Trời Của Điện Lạnh Thanh Tú?
                            </h2>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-orange-500 to-yellow-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <ShieldCheckIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-offwhite mb-2">Kỹ thuật viên chuyên nghiệp</h3>
                                        <p className="text-gray-700 dark:text-bluish">Đội ngũ có kinh nghiệm hơn 8 năm lắp đặt hệ thống năng lượng mặt trời</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-orange-500 to-yellow-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <ClockIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-offwhite mb-2">Bảo hành dài hạn</h3>
                                        <p className="text-bluish">Bảo hành 5-10 năm, hỗ trợ kỹ thuật suốt đời</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-orange-500 to-yellow-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <CheckCircleIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-offwhite mb-2">Sản phẩm chính hãng</h3>
                                        <p className="text-bluish">Sử dụng tấm thu nhiệt và thiết bị chính hãng, chất lượng cao</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-orange-500 to-yellow-500 p-8 rounded-2xl text-white">
                            <h3 className="text-2xl font-bold mb-6">Liên Hệ Năng Lượng Mặt Trời</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <PhoneIcon className="h-6 w-6" />
                                    <div>
                                        <p className="font-semibold">Hotline 24/7</p>
                                        <p className="text-lg">0393.643.137</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-6 w-6 flex items-center justify-center">📧</div>
                                    <div>
                                        <p className="font-semibold">Email</p>
                                        <p>thanhtupy@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-6 w-6 flex items-center justify-center">📍</div>
                                    <div>
                                        <p className="font-semibold">Địa chỉ</p>
                                        <p>05 Phạm Ngũ Lão, Phường Bình Phước, Tỉnh Đồng Nai</p>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full navbutton text-white py-3 rounded-lg font-semibold mt-6">
                                Đặt Lịch Khảo Sát Miễn Phí
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Process Section */}
            <div className="py-20 px-6 bg-darkblue">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-offwhite mb-6">
                            Quy Trình Lắp Đặt Năng Lượng Mặt Trời
                        </h2>
                        <p className="text-lg text-bluish">
                            5 bước đơn giản để có hệ thống nước nóng năng lượng mặt trời chất lượng
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
                        {[
                            { step: "01", title: "Liên hệ", desc: "Gọi hotline hoặc đặt lịch khảo sát" },
                            { step: "02", title: "Khảo sát", desc: "Đo đạc, thiết kế và báo giá chi tiết" },
                            { step: "03", title: "Ký hợp đồng", desc: "Thống nhất điều khoản và ký hợp đồng" },
                            { step: "04", title: "Lắp đặt", desc: "Thi công lắp đặt hệ thống hoàn chỉnh" },
                            { step: "05", title: "Nghiệm thu", desc: "Kiểm tra, bàn giao và hướng dẫn sử dụng" }
                        ].map((item, index) => (
                            <div key={index} className="text-center">
                                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-white font-bold text-xl">{item.step}</span>
                                </div>
                                <h3 className="text-xl font-bold text-offwhite mb-2">{item.title}</h3>
                                <p className="text-bluish">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SolarWaterHeaterServices;