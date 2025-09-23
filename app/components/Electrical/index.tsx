"use client"
import Image from 'next/image';
import { CheckCircleIcon, WrenchScrewdriverIcon, ShieldCheckIcon, ClockIcon, PhoneIcon, BoltIcon, HomeIcon } from '@heroicons/react/24/outline';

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
        icon: BoltIcon,
        title: "Lắp đặt hệ thống điện",
        description: "Lắp đặt hệ thống điện mới, nâng cấp tủ điện, đi dây điện trong nhà",
        price: "Từ 500.000đ",
        features: ["Khảo sát miễn phí", "Thiết kế hệ thống", "Bảo hành 12 tháng", "Đảm bảo an toàn"]
    },
    {
        icon: WrenchScrewdriverIcon,
        title: "Sửa chữa điện",
        description: "Sửa chữa các sự cố điện, thay thế thiết bị điện hỏng, kiểm tra an toàn",
        price: "Từ 200.000đ",
        features: ["Kiểm tra miễn phí", "Sửa chữa tại nhà", "Phụ kiện chính hãng", "Hỗ trợ 24/7"]
    },
    {
        icon: HomeIcon,
        title: "Bảo trì hệ thống điện",
        description: "Bảo trì định kỳ, kiểm tra an toàn điện, vệ sinh tủ điện",
        price: "Từ 300.000đ",
        features: ["Kiểm tra định kỳ", "Báo cáo chi tiết", "Tư vấn an toàn", "Kế hoạch bảo trì"]
    }
];

const priceList: PriceItem[] = [
    { service: "Lắp đặt tủ điện 4-6 cầu dao", price: "800.000đ", note: "Bao gồm tủ điện + cầu dao + công lắp đặt" },
    { service: "Lắp đặt tủ điện 8-12 cầu dao", price: "1.200.000đ", note: "Bao gồm tủ điện + cầu dao + công lắp đặt" },
    { service: "Đi dây điện trong nhà (1 điểm)", price: "150.000đ", note: "Bao gồm dây điện + ổ cắm/công tắc" },
    { service: "Thay cầu dao tự động", price: "200.000đ", note: "Cầu dao chính hãng + công thay" },
    { service: "Sửa chập điện, cháy cầu chì", price: "250.000đ", note: "Kiểm tra nguyên nhân + sửa chữa" },
    { service: "Lắp đặt quạt trần", price: "300.000đ", note: "Bao gồm quạt + điều khiển + lắp đặt" },
    { service: "Sửa chữa thiết bị điện", price: "200.000đ", note: "Chưa bao gồm phụ tùng thay thế" },
    { service: "Kiểm tra an toàn điện toàn nhà", price: "400.000đ", note: "Báo cáo chi tiết + tư vấn khắc phục" }
];

const ElectricalServices = () => {
    return (
        <div className="bg-white dark:bg-navyblue min-h-screen">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                            Dịch Vụ Điện Dân Dụng Chuyên Nghiệp
                        </h1>
                        <p className="text-xl lg:text-2xl mb-8 opacity-90">
                            Lắp đặt, sửa chữa điện dân dụng an toàn tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến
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
                            Dịch Vụ Điện Dân Dụng
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish max-w-3xl mx-auto">
                            Điện Lạnh Thanh Tú cung cấp đầy đủ các dịch vụ điện dân dụng tại Phường Bình Phước, Phường Đồng Xoài, Phường Đồng Phú, Phường Thuận Phú, Xã Đồng Tiến và các khu vực lân cận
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

            {/* Safety Warning Section */}
            <div className="py-20 px-6 bg-red-900 bg-opacity-20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <div className="bg-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                            <BoltIcon className="h-8 w-8 text-white" />
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-offwhite mb-6">
                            ⚠️ Cảnh Báo An Toàn Điện
                        </h2>
                        <p className="text-lg text-red-300 max-w-4xl mx-auto">
                            Điện là nguồn năng lượng nguy hiểm. Không tự ý sửa chữa điện nếu không có kinh nghiệm. 
                            Hãy liên hệ với thợ điện chuyên nghiệp để đảm bảo an toàn cho gia đình bạn.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: "🔌", title: "Không chạm tay ướt", desc: "Không bao giờ chạm vào thiết bị điện khi tay ướt" },
                            { icon: "⚡", title: "Tắt cầu dao chính", desc: "Luôn tắt cầu dao trước khi sửa chữa điện" },
                            { icon: "🧰", title: "Dùng dụng cụ cách điện", desc: "Sử dụng dụng cụ có cách điện khi làm việc" },
                            { icon: "👨‍🔧", title: "Gọi thợ chuyên nghiệp", desc: "Liên hệ thợ điện khi gặp sự cố phức tạp" }
                        ].map((item, index) => (
                            <div key={index} className="bg-red-800 bg-opacity-30 p-6 rounded-xl text-center">
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="text-lg font-bold text-offwhite mb-2">{item.title}</h3>
                                <p className="text-red-200 text-sm">{item.desc}</p>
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
                            Bảng Giá Dịch Vụ Điện Dân Dụng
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
                            Khu Vực Phục Vụ Điện Dân Dụng
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish">
                            Điện Lạnh Thanh Tú phục vụ lắp đặt, sửa chữa điện dân dụng tại các khu vực sau ở Tỉnh Đồng Nai
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                area: "Phường Bình Phước",
                                description: "Khu vực trụ sở chính - phục vụ 24/7",
                                services: ["Lắp đặt tủ điện", "Sửa chữa điện tại nhà", "Đi dây điện mới", "Kiểm tra an toàn điện"]
                            },
                            {
                                area: "Phường Đồng Xoài",
                                description: "Phục vụ nhanh chóng trong ngày",
                                services: ["Sửa chập điện khẩn cấp", "Thay cầu dao tự động", "Lắp quạt trần", "Kiểm tra miễn phí"]
                            },
                            {
                                area: "Phường Đồng Phú",
                                description: "Dịch vụ tận nơi chuyên nghiệp",
                                services: ["Nâng cấp hệ thống điện", "Lắp đặt thiết bị điện", "Sửa chữa tại nhà", "Tư vấn an toàn"]
                            },
                            {
                                area: "Phường Thuận Phú",
                                description: "Hỗ trợ kỹ thuật chuyên sâu",
                                services: ["Thiết kế hệ thống điện", "Bảo trì định kỳ", "Sửa chữa thiết bị", "Hướng dẫn sử dụng"]
                            },
                            {
                                area: "Xã Đồng Tiến",
                                description: "Mở rộng phục vụ khu vực nông thôn",
                                services: ["Lắp điện cho nhà dân", "Sửa chữa điện nông thôn", "Tư vấn tiết kiệm điện", "Hỗ trợ kỹ thuật"]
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
                                Tại Sao Chọn Dịch Vụ Điện Dân Dụng Của Điện Lạnh Thanh Tú?
                            </h2>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <ShieldCheckIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-offwhite mb-2">Thợ điện có chứng chỉ</h3>
                                        <p className="text-gray-700 dark:text-bluish">Đội ngũ thợ điện có chứng chỉ hành nghề, kinh nghiệm hơn 12 năm</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <ClockIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-offwhite mb-2">Hỗ trợ khẩn cấp 24/7</h3>
                                        <p className="text-bluish">Sẵn sàng hỗ trợ sự cố điện khẩn cấp mọi lúc trong ngày</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <CheckCircleIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-offwhite mb-2">Thiết bị chuẩn an toàn</h3>
                                        <p className="text-bluish">Sử dụng thiết bị điện chuẩn an toàn, bảo hành 6-12 tháng</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-8 rounded-2xl text-white">
                            <h3 className="text-2xl font-bold mb-6">Liên Hệ Thợ Điện</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <PhoneIcon className="h-6 w-6" />
                                    <div>
                                        <p className="font-semibold">Hotline Khẩn Cấp 24/7</p>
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
                                Đặt Lịch Thợ Điện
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
                            Quy Trình Dịch Vụ Điện Dân Dụng
                        </h2>
                        <p className="text-lg text-bluish">
                            4 bước đơn giản để có hệ thống điện an toàn
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Liên hệ", desc: "Gọi hotline khẩn cấp hoặc đặt lịch" },
                            { step: "02", title: "Khảo sát", desc: "Thợ điện đến kiểm tra và báo giá" },
                            { step: "03", title: "Thi công", desc: "Lắp đặt/sửa chữa đảm bảo an toàn" },
                            { step: "04", title: "Nghiệm thu", desc: "Kiểm tra an toàn và bảo hành" }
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

export default ElectricalServices;