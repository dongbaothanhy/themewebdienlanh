"use client"
import Image from 'next/image';
import { CheckCircleIcon, WrenchScrewdriverIcon, ShieldCheckIcon, ClockIcon, PhoneIcon } from '@heroicons/react/24/outline';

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
        title: "Sửa chữa máy lạnh",
        description: "Chẩn đoán và sửa chữa các lỗi máy lạnh không lạnh, rò gas, tiếng ồn",
        price: "Từ 200.000đ",
        features: ["Kiểm tra miễn phí", "Thay linh kiện chính hãng", "Bảo hành 6 tháng", "Hỗ trợ 24/7"]
    },
    {
        icon: CheckCircleIcon,
        title: "Vệ sinh máy lạnh",
        description: "Vệ sinh sâu dàn lạnh, dàn nóng, thay gas và kiểm tra toàn bộ hệ thống",
        price: "Từ 150.000đ",
        features: ["Vệ sinh dàn lạnh", "Vệ sinh dàn nóng", "Kiểm tra gas", "Khử khuẩn"]
    },
    {
        icon: ShieldCheckIcon,
        title: "Lắp đặt máy lạnh",
        description: "Lắp đặt máy lạnh mới, di dời máy lạnh với quy trình chuẩn kỹ thuật",
        price: "Từ 300.000đ",
        features: ["Khảo sát miễn phí", "Thi công chuẩn kỹ thuật", "Bảo hành 12 tháng", "Hỗ trợ kỹ thuật"]
    }
];

const priceList: PriceItem[] = [
    { service: "Vệ sinh máy lạnh 1 chiều (< 1.5HP)", price: "150.000đ", note: "Bao gồm vệ sinh dàn lạnh + dàn nóng" },
    { service: "Vệ sinh máy lạnh 1 chiều (> 1.5HP)", price: "200.000đ", note: "Bao gồm vệ sinh dàn lạnh + dàn nóng" },
    { service: "Vệ sinh máy lạnh 2 chiều (< 1.5HP)", price: "180.000đ", note: "Bao gồm vệ sinh dàn lạnh + dàn nóng" },
    { service: "Vệ sinh máy lạnh 2 chiều (> 1.5HP)", price: "250.000đ", note: "Bao gồm vệ sinh dàn lạnh + dàn nóng" },
    { service: "Thay gas R32 (1HP)", price: "400.000đ", note: "Gas chính hãng + công thay" },
    { service: "Thay gas R410A (1HP)", price: "450.000đ", note: "Gas chính hãng + công thay" },
    { service: "Sửa chữa máy lạnh không lạnh", price: "200.000đ", note: "Chưa bao gồm phụ tùng thay thế" },
    { service: "Lắp đặt máy lạnh mới", price: "300.000đ", note: "Trong phạm vi 5m đường ống" }
];

const AirConditionerServices = () => {
    return (
        <div className="bg-white dark:bg-navyblue min-h-screen">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center">
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                            Dịch Vụ Máy Lạnh Chuyên Nghiệp
                        </h1>
                        <p className="text-xl lg:text-2xl mb-8 opacity-90">
                            Sửa chữa, lắp đặt, vệ sinh máy lạnh tại Bình Phước, Đồng Xoài, Đồng Phú, Thuận Phú, Đồng Tiến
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
                            Dịch Vụ Máy Lạnh
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish max-w-3xl mx-auto">
                            Điện Lạnh Thanh Tú cung cấp đầy đủ các dịch vụ máy lạnh tại Phường Bình Phước, Phường Đồng Xoài, Phường Đồng Phú, Phường Thuận Phú, Xã Đồng Tiến và các khu vực lân cận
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
                            Bảng Giá Dịch Vụ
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

            {/* Why Choose Us Section */}
            <div className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-8">
                                Tại Sao Chọn Điện Lạnh Thanh Tú?
                            </h2>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <ShieldCheckIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-offwhite mb-2">Kỹ thuật viên chuyên nghiệp</h3>
                                        <p className="text-gray-700 dark:text-bluish">Đội ngũ thợ có chứng chỉ, kinh nghiệm hơn 10 năm trong nghề</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <ClockIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-offwhite mb-2">Phục vụ 24/7</h3>
                                        <p className="text-bluish">Hỗ trợ khẩn cấp mọi lúc, kể cả cuối tuần và ngày lễ</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                                        <CheckCircleIcon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-offwhite mb-2">Bảo hành dài hạn</h3>
                                        <p className="text-bluish">Bảo hành 6-12 tháng, cam kết chất lượng dịch vụ</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-500 to-blue-500 p-8 rounded-2xl text-white">
                            <h3 className="text-2xl font-bold mb-6">Liên Hệ Ngay</h3>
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
                                Đặt Lịch Ngay
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Service Areas Section */}
            <div className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-6">
                            Khu Vực Phục Vụ
                        </h2>
                        <p className="text-lg text-gray-700 dark:text-bluish">
                            Điện Lạnh Thanh Tú phục vụ tại các khu vực sau ở Tỉnh Đồng Nai
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                area: "Phường Bình Phước",
                                description: "Khu vực trụ sở chính - phục vụ 24/7",
                                services: ["Sửa chữa máy lạnh", "Vệ sinh máy lạnh", "Lắp đặt máy lạnh", "Bảo trì định kỳ"]
                            },
                            {
                                area: "Phường Đồng Xoài",
                                description: "Phục vụ nhanh chóng trong ngày",
                                services: ["Sửa chữa khẩn cấp", "Vệ sinh chuyên sâu", "Thay gas máy lạnh", "Kiểm tra miễn phí"]
                            },
                            {
                                area: "Phường Đồng Phú",
                                description: "Dịch vụ tận nơi chuyên nghiệp",
                                services: ["Lắp đặt máy lạnh mới", "Di dời máy lạnh", "Sửa chữa tại nhà", "Tư vấn kỹ thuật"]
                            },
                            {
                                area: "Phường Thuận Phú",
                                description: "Hỗ trợ kỹ thuật chuyên sâu",
                                services: ["Sửa máy lạnh không lạnh", "Thay liệu kiện", "Vệ sinh dàn nóng", "Bảo hành dài hạn"]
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

            {/* Process Section */}
            <div className="py-20 px-6 bg-gray-100 dark:bg-darkblue">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-offwhite mb-6">
                            Quy Trình Làm Việc
                        </h2>
                        <p className="text-lg text-bluish">
                            4 bước đơn giản để có dịch vụ máy lạnh chất lượng
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Liên hệ", desc: "Gọi hotline hoặc đặt lịch online" },
                            { step: "02", title: "Khảo sát", desc: "Kỹ thuật viên đến kiểm tra và báo giá" },
                            { step: "03", title: "Thực hiện", desc: "Tiến hành sửa chữa/vệ sinh/lắp đặt" },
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

export default AirConditionerServices;