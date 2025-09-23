import React, { useState } from "react";
import Link from "next/link";
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface NavigationItem {
    name: string;
    href: string;
    current: boolean;
    hasSubmenu?: boolean;
    submenu?: SubMenuItem[];
}

interface SubMenuItem {
    name: string;
    href: string;
}

const serviceSubmenu: SubMenuItem[] = [
    { name: 'Máy Lạnh', href: '/may-lanh' },
    { name: 'Tủ Lạnh', href: '/tu-lanh' },
    { name: 'Máy giặt', href: '/may-giat' },
    { name: 'Điện Dân Dụng', href: '/dien-dan-dung' },
    { name: 'Nước Nóng Năng Lượng Mặt Trời', href: '/nuoc-nong-nang-luong-mat-troi' },
];

const navigation: NavigationItem[] = [
    { name: 'Trang chủ', href: '#home-section', current: false },
    { name: 'Dịch vụ', href: '#services-section', current: false, hasSubmenu: true, submenu: serviceSubmenu },
    { name: 'Giới thiệu', href: '#about-section', current: false },
    { name: 'Blog', href: '#blog-section', current: false },
    { name: 'Liên hệ', href: '#contact-section', current: false },
]

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ')
}

const Data = () => {
    const [expandedSubmenu, setExpandedSubmenu] = useState<string | null>(null);

    const toggleSubmenu = (itemName: string) => {
        setExpandedSubmenu(expandedSubmenu === itemName ? null : itemName);
    };

    return (
        <div className="rounded-md max-w-sm w-full">
            <div className="flex-1 space-y-4 py-1">
                <div className="sm:block">
                    <div className="space-y-1 px-5 pt-2 pb-3">
                        {navigation.map((item) => (
                            <div key={item.name}>
                                {item.hasSubmenu ? (
                                    <>
                                        <button
                                            onClick={() => toggleSubmenu(item.name)}
                                            className={classNames(
                                                item.current ? 'bg-gray-900 text-purple' : 'text-black hover:bg-gray-700 hover:text-purple',
                                                'w-full flex justify-between items-center py-2 rounded-md text-base font-medium'
                                            )}
                                        >
                                            {item.name}
                                            {expandedSubmenu === item.name ? (
                                                <ChevronDownIcon className="h-4 w-4" />
                                            ) : (
                                                <ChevronRightIcon className="h-4 w-4" />
                                            )}
                                        </button>
                                        {expandedSubmenu === item.name && (
                                            <div className="ml-4 mt-2 space-y-1">
                                                {item.submenu?.map((subItem) => (
                                                    <Link
                                                        key={subItem.name}
                                                        href={subItem.href}
                                                        className="block py-2 px-3 text-sm text-gray-600 hover:text-purple hover:bg-gray-100 rounded-md"
                                                    >
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        href={item.href}
                                        className={classNames(
                                            item.current ? 'bg-gray-900 text-purple' : 'text-black hover:bg-gray-700 hover:text-purple',
                                            'block py-2 rounded-md text-base font-medium'
                                        )}
                                        aria-current={item.current ? 'page' : undefined}
                                    >
                                        {item.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                        <div className="mt-4"></div>
                        <button className="bg-navyblue w-full hover:text-white text-white border border-purple font-medium py-2 px-4 rounded mb-3">
                            Báo giá miễn phí
                        </button>
                        <button className="bg-green-600 hover:bg-red-600 w-full text-white font-medium py-2 px-4 rounded transition-colors">
                            Gọi ngay
                        </button>
                    </div>
                </div>
                
                {/* Theme Toggle for Mobile - Temporarily removed to fix error */}
                <div className="mt-8 pt-6 border-t border-gray-700">
                    <div className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">Chế độ hiển thị: SỮd dụng nút ở góc trên</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Data;