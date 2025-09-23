"use client"
import Image from 'next/image';
import { CheckCircleIcon, WrenchScrewdriverIcon, ShieldCheckIcon, ClockIcon, PhoneIcon, HomeIcon } from '@heroicons/react/24/outline';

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
        icon: WrenchScrewdriverIcon,
        title: "Sửa chữa tủ lạnh",
        description: "Chẩn đoán và sửa chữa các lỗi tủ lạnh không lạnh, đóng tuyết, kêu to",
        price: "Từ 150.000đ",
        features: ["Kiểm tra miễn phí", "Thay linh kiện chính hãng", "Bảo hành 3-6 tháng", "Hỗ trợ 24/7"]
    },
    {
        icon: HomeIcon,
        title: "Vệ sinh tủ lạnh",
        description: "Vệ sinh toàn bộ tủ lạnh, thay gas, kiểm tra hệ thống làm lạnh",
        price: "Từ 120.000đ",
        features: ["Vệ sinh khoang tủ", "Kiểm tra gas", "Vệ sinh dàn lạnh", "Khử mùi hôi"]
    },
    {
        icon: ShieldCheckIcon,
        title: "Lắp đặt tủ lạnh",
        description: "Lắp đặt tủ lạnh mới, di dời tủ lạnh với quy trình chuẩn kỹ thuật",
        price: "Từ 250.000đ",
        features: ["Khảo sát miễn phí", "Lắp đặt chuẩn kỹ thuật", "Bảo hành 6 tháng", "Hướng dẫn sử dụng"]
    }
];

const priceList: PriceItem[] = [
    { service: "Vệ sinh tủ lạnh 1 cửa", price: "120.000đ", note: "Bao gồm vệ sinh toàn bộ + khử mùi" },
    { service: "Vệ sinh tủ lạnh 2 cửa", price: "150.000đ", note: "Bao gồm vệ sinh ngăn đông + ngăn mát" },
    { service: "Thay gas tủ lạnh R134A", price: "350.000đ", note: "Gas chính hãng + công thay" },
    { service: "Thay gas tủ lạnh R600A", price: "400.000đ", note: "Gas chính hãng + công thay" },
    { service: "Sửa tủ lạnh không lạnh", price: "200.000đ", note: "Chưa bao gồm phụ tùng thay thế" },
    { service: "Thay compressor tủ lạnh", price: "1.200.000đ", note: "Compressor chính hãng + công lắp đặt" },
    { service: "Sửa tủ lạnh đóng tuyết", price: "180.000đ", note: "Kiểm tra hệ thống rã đông" },
    { service: "Lắp đặt tủ lạnh mới", price: "250.000đ", note: "Bao gồm vận chuyển trong nội thành" }
];

const RefrigeratorServices = () => {
    return (
        <div className="bg-white dark:bg-navyblue min-h-screen">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                            Dịch Vụ Tủ Lạnh Chuyên Nghiệp
                        </h1>
                        <p className="text-xl lg:text-2xl mb-8 opacity-90">
                            Sửa chữa, lắp đặt, vệ sinh tủ lạnh tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến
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
                            Dịch Vụ Tủ Lạnh
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish max-w-3xl mx-auto">
                            Điện Lạnh Thanh Tú cung cấp đầy đủ các dịch vụ tủ lạnh tại Phường Bình Phước, Phường Đồng Xoài, Phường Đồng Phú, Phường Thuận Phú, Xã Đồng Tiến và các khu vực lân cận
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-white dark:bg-blue p-8 rounded-2xl hover:transform hover:scale-105 transition-all duration-300 shadow-lg dark:shadow-none">
                                <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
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
                            Bảng Giá Dịch Vụ Tủ Lạnh
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish">
                            Giá cả minh bạch, cạnh tranh - Báo giá chính xác sau khi khảo sát
                        </p>
                    </div>

                    <div className="bg-white dark:bg-blue rounded-2xl overflow-hidden shadow-lg dark:shadow-none">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-purple-500 to-blue-500">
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

            {/* Service Areas Section */}
            <div className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-6">
                            Khu Vực Phục Vụ Tủ Lạnh
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish">
                            Điện Lạnh Thanh Tú phục vụ sửa chữa tủ lạnh tại các khu vực sau ở Tỉnh Đồng Nai
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                area: "Phường Bình Phước",
                                description: "Khu vực trụ sở chính - phục vụ 24/7",
                                services: ["Sửa tủ lạnh tại nhà", "Vệ sinh tủ lạnh", "Thay gas tủ lạnh", "Bảo trì định kỳ"]
                            },
                            {
                                area: "Phường Đồng Xoài",
                                description: "Phục vụ nhanh chóng trong ngày",
                                services: ["Sửa tủ lạnh không lạnh", "Thay compressor", "Sửa đóng tuyết", "Kiểm tra miễn phí"]
                            },
                            {
                                area: "Phường Đồng Phú",
                                description: "Dịch vụ tận nơi chuyên nghiệp",
                                services: ["Lắp đặt tủ lạnh mới", "Di dời tủ lạnh", "Sửa chữa tại nhà", "Tư vấn kỹ thuật"]
                            },
                            {
                                area: "Phường Thuận Phú",
                                description: "Hỗ trợ kỹ thuật chuyên sâu",
                                services: ["Sửa tủ lạnh kêu to", "Thay linh kiện", "Vệ sinh dàn lạnh", "Bảo hành dài hạn"]
                            },
                            {
                                area: "Xã Đồng Tiến",
                                description: "Mở rộng phục vụ khu vực nông thôn",
                                services: ["Lắp đặt tại nhà dân", "Bảo trì định kỳ", "Hướng dẫn sử dụng", "Hỗ trợ kỹ thuật"]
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

                    <div className="mt-12 text-center">
                        <p className="text-gray-700 dark:text-bluish mb-4">
                            <strong className="text-gray-900 dark:text-offwhite">Lưu ý:</strong> Chúng tôi cũng phục vụ các khu vực khác trong Tỉnh Đồng Nai
                        </p>
                        <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-500 transition-all">
                            Gọi ngay để kiểm tra khu vực của bạn
                        </button>
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="py-20 px-6 bg-gray-100 dark:bg-darkblue">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-8">
                                Tại Sao Chọn Dịch Vụ Tủ Lạnh Của Điện Lạnh Thanh Tú?
                            </h2>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <ShieldCheckIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-offwhite mb-2">Thợ sửa tủ lạnh chuyên nghiệp</h3>
                                        <p className="text-gray-700 dark:text-bluish">Đội ngũ kỹ thuật có kinh nghiệm hơn 10 năm sửa chữa tủ lạnh các hãng</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <ClockIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-offwhite mb-2">Phục vụ tận nhà 24/7</h3>
                                        <p className="text-gray-700 dark:text-bluish">Sửa chữa tủ lạnh tại nhà, hỗ trợ khẩn cấp mọi lúc</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <CheckCircleIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-offwhite mb-2">Gas và linh kiện chính hãng</h3>
                                        <p className="text-bluish">Sử dụng gas R134A, R600A chính hãng, bảo hành 3-6 tháng</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-8 rounded-2xl text-white">
                            <h3 className="text-2xl font-bold mb-6">Liên Hệ Sửa Tủ Lạnh</h3>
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
                                Đặt Lịch Sửa Tủ Lạnh
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Process Section */}
            <div className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-offwhite mb-6">
                            Quy Trình Sửa Tủ Lạnh
                        </h2>
                        <p className="text-lg text-bluish">
                            4 bước đơn giản để có dịch vụ tủ lạnh chất lượng
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Liên hệ", desc: "Gọi hotline hoặc đặt lịch online" },
                            { step: "02", title: "Khảo sát", desc: "Thợ đến kiểm tra tủ lạnh và báo giá" },
                            { step: "03", title: "Sửa chữa", desc: "Tiến hành sửa chữa/vệ sinh/lắp đặt" },
                            { step: "04", title: "Bàn giao", desc: "Kiểm tra và bảo hành dài hạn" }
                        ].map((item, index) => (
                            <div key={index} className="text-center">
                                <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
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

export default RefrigeratorServices;