"use client"
import Image from "next/image";
import { Disclosure } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/20/solid';

interface faqdata {
    heading: string;
    subheading: string;
    category: string;
}

const faqdata: faqdata[] = [
    {
        category: "Máy Lạnh",
        heading: "Máy lạnh không lạnh hoặc lạnh yếu, nguyên nhân do đâu?",
        subheading: 'Có nhiều nguyên nhân như: thiếu gas, bộ lọc bẩn, dàn nóng bị tắc, máy nén hỏng. Điện Lạnh Thanh Tú sẽ kiểm tra toàn diện và đưa ra giải pháp phù hợp nhất.'
    },
    {
        category: "Tủ Lạnh",
        heading: "Tủ lạnh kêu to, có cần sửa chữa ngay không?",
        subheading: 'Tiếng kêu bất thường có thể do motor quạt hỏng, máy nén bị lỗi. Nếu tiếng kêu lớn và liên tục, nên liên hệ Điện Lạnh Thanh Tú ngay.'
    },
    {
        category: "Năng Lượng Mặt Trời",
        heading: "Hệ thống nước nóng năng lượng mặt trời có tiết kiệm được không?",
        subheading: 'Có thể tiết kiệm 70-90% chi phí điện nước nóng hàng tháng. Thời gian hoàn vốn khoảng 2-3 năm với bảo hành dài hạn.'
    },
    {
        category: "Bảo Hành",
        heading: "Chính sách bảo hành của Thanh Tú như thế nào?",
        subheading: 'Bảo hành máy lạnh 6-12 tháng, tủ lạnh 3-6 tháng, hệ thống năng lượng mặt trời 5-10 năm. Hỗ trợ 24/7 trong thời gian bảo hành.'
    },
    {
        category: "Giá Cả",
        heading: "Chi phí dịch vụ của Thanh Tú có cạnh tranh không?",
        subheading: 'Điện Lạnh Thanh Tú cam kết giá cả cạnh tranh nhất. Báo giá miễn phí, minh bạch chi phí, không phát sinh chi phí ẩn.'
    }
];

const Faq = () => {
    return (
        <div className="my-20 px-6" id="contact-section">
            <h3 className="text-center text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-3">Câu Hỏi Thường Gặp</h3>
            <p className="text-center lg:text-lg font-normal text-black dark:text-bluish">Giải đáp những thắc mắc phổ biến về dịch vụ điện lạnh, năng lượng mặt trời <br /> và điện dân dụng của Điện Lạnh Thanh Tú</p>

            <div className="mx-auto max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Column-1 - FAQ Items */}
                    <div>
                        <div className="w-full px-4 pt-16">
                            {faqdata.map((items, i) => (
                                <div className="mx-auto w-full max-w-5xl rounded-2xl bg-white dark:bg-blue py-8 px-6 mb-5 shadow-lg dark:shadow-none" key={i}>
                                    <Disclosure>
                                        {({ open }) => (
                                            <>
                                                <Disclosure.Button className="flex w-full justify-between rounded-lg text-gray-900 dark:text-offwhite sm:px-4 sm:py-2 text-left md:text-lg font-medium">
                                                    <div className="text-left">
                                                        <div className="text-xs text-purple-600 dark:text-purple-400 mb-1 font-normal">{items.category}</div>
                                                        <span>{items.heading}</span>
                                                    </div>
                                                    <ChevronUpIcon
                                                        className={`${open ? 'rotate-180 transform' : ''
                                                            } h-5 w-5 text-purple-600 dark:text-purple-500 flex-shrink-0 ml-4`}
                                                    />
                                                </Disclosure.Button>
                                                <Disclosure.Panel className="px-4 pt-4 pb-2 md:text-base text-black dark:text-bluish font-normal">
                                                    {items.subheading}
                                                </Disclosure.Panel>
                                            </>
                                        )}
                                    </Disclosure>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Column-2 - Contact Info */}
                    <div className="mt-16 lg:mt-32">
                        <div className="bg-white dark:bg-blue rounded-2xl p-8 mb-8 shadow-lg dark:shadow-none">
                            <h4 className="text-2xl font-bold text-gray-900 dark:text-offwhite mb-6">Liên Hệ Điện Lạnh Thanh Tú</h4>
                            <div className="space-y-4 text-black dark:text-bluish">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                        📞
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-offwhite">Hotline 24/7</p>
                                        <p>0393.643.137</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                        📧
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-offwhite">Email</p>
                                        <p>thanhtupy@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                                        📍
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-offwhite">Địa chỉ</p>
                                        <p>05 Phạm Ngũ Lão, Phường Bình Phước, Tỉnh Đồng Nai</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="text-center">
                            <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-500 transition-all w-full">
                                Gọi Ngay Để Được Tư Vấn
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Faq;