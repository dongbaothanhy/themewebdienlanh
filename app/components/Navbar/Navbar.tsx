import { Disclosure, Menu, Transition } from '@headlessui/react';
import Link from 'next/link';
import React, { Fragment } from 'react';
import { Bars3Icon, ChevronDownIcon } from '@heroicons/react/24/outline';
import Drawer from "./Drawer";
import Drawerdata from "./Drawerdata";
// import Contactusform from './Contactus';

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

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <Disclosure as="nav" className="navbar">
            <>
                <div className="mx-auto max-w-7xl p-3 md:p-4 lg:px-8">
                    <div className="relative flex h-12 sm:h-20 items-center">
                        <div className="flex flex-1 items-center sm:justify-between">

                            {/* LOGO */}

                            <div className="flex flex-shrink-0 items-center">
                                <img
                                    className="block h-10 w-20px lg:hidden"
                                    src={'/images/Logo/logo.svg'}
                                    alt="Crypto-Logo"
                                />
                                <img
                                    className="hidden h-48px w-48px lg:block"
                                    src={'/images/Logo/logo.svg'}
                                    alt="Crypto-Logo"
                                />
                            </div>

                            {/* LINKS */}

                            <div className="hidden lg:flex items-center border-right ">
                                <div className="flex justify-end space-x-4">
                                    {navigation.map((item) => (
                                        item.hasSubmenu ? (
                                            <Menu as="div" className="relative" key={item.name}>
                                                <Menu.Button className={classNames(
                                                    item.current ? 'bg-gray-900' : 'navlinks text-white hover:text-offwhite hover-underline',
                                                    'px-3 py-4 rounded-md text-lg font-normal flex items-center'
                                                )}>
                                                    {item.name}
                                                    <ChevronDownIcon className="ml-1 h-4 w-4" aria-hidden="true" />
                                                </Menu.Button>
                                                <Transition
                                                    as={Fragment}
                                                    enter="transition ease-out duration-100"
                                                    enterFrom="transform opacity-0 scale-95"
                                                    enterTo="transform opacity-100 scale-100"
                                                    leave="transition ease-in duration-75"
                                                    leaveFrom="transform opacity-100 scale-100"
                                                    leaveTo="transform opacity-0 scale-95"
                                                >
                                                    <Menu.Items className="absolute left-0 mt-2 w-48 origin-top-left divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50 font-sans">
                                                        <div className="px-1 py-1">
                                                            {item.submenu?.map((subItem) => (
                                                                <Menu.Item key={subItem.name}>
                                                                    {({ active }) => (
                                                                        <Link
                                                                            href={subItem.href}
                                                                            className={classNames(
                                                                                active ? 'bg-purple-500 text-white' : 'text-gray-900',
                                                                                'group flex w-full items-center rounded-md px-2 py-2 text-sm font-medium'
                                                                            )}
                                                                        >
                                                                            {subItem.name}
                                                                        </Link>
                                                                    )}
                                                                </Menu.Item>
                                                            ))}
                                                        </div>
                                                    </Menu.Items>
                                                </Transition>
                                            </Menu>
                                        ) : (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className={classNames(
                                                    item.current ? 'bg-gray-900' : 'navlinks text-white hover:text-offwhite hover-underline',
                                                    'px-3 py-4 rounded-md text-lg font-normal'
                                                )}
                                                aria-current={item.href ? 'page' : undefined}
                                            >
                                                {item.name}
                                            </Link>
                                        )
                                    ))}
                                </div>

                            </div>
                            <div className='hidden lg:flex items-center gap-4'>
                                <a href="#contact-section" className='text-xl font-semibold py-4 px-6 lg:px-8 navbutton text-white inline-block text-center hover:scale-105 transition-transform'>Báo giá miễn phí</a>
                                <a href="tel:0393643137" className='text-xl font-semibold py-4 px-6 lg:px-8 bg-green-600 hover:bg-red-600 text-white rounded-lg transition-all hover:scale-105 inline-block text-center'>Gọi ngay</a>
                            </div>
                            {/* <Contactusform /> */}
                        </div>


                        {/* DRAWER FOR MOBILE VIEW */}

                        {/* DRAWER ICON */}

                        <div className='block lg:hidden'>
                            <Bars3Icon className="block h-6 w-6 text-white" aria-hidden="true" onClick={() => setIsOpen(true)} />
                        </div>

                        {/* DRAWER LINKS DATA */}

                        <Drawer isOpen={isOpen} setIsOpen={setIsOpen}>
                            <Drawerdata />
                        </Drawer>

                    </div>
                </div>
            </>
        </Disclosure>
    )
}

export default Navbar;