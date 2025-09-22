"use client"
import { ClockIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react';

const TopBar = () => {
    const [isDark, setIsDark] = useState(true);
    
    useEffect(() => {
        // Simple theme detection
        const isDarkMode = document.documentElement.classList.contains('dark') || 
                           (!document.documentElement.classList.contains('light') && 
                            window.matchMedia('(prefers-color-scheme: dark)').matches);
        setIsDark(isDarkMode);
    }, []);
    
    const toggleTheme = () => {
        const root = document.documentElement;
        const newIsDark = !isDark;
        
        // Remove all theme classes
        root.classList.remove('light', 'dark');
        
        // Add new theme
        root.classList.add(newIsDark ? 'dark' : 'light');
        
        // Update state
        setIsDark(newIsDark);
        
        // Save to localStorage
        localStorage.setItem('theme', newIsDark ? 'dark' : 'light');
    };
    return (
        <div className="bg-darkblue dark:bg-gray-900 text-white py-2 px-4 text-sm border-b border-gray-700 dark:border-gray-600 transition-colors">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4">
                {/* Giờ làm việc */}
                <div className="flex items-center gap-2">
                    <ClockIcon className="h-4 w-4 text-green-400" />
                    <span className="text-gray-300">Giờ làm việc:</span>
                    <span className="font-medium text-white">7:00 - 18:00 (Thứ 2 - CN)</span>
                </div>
                
                {/* Thông tin liên hệ */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="flex items-center gap-2">
                        <PhoneIcon className="h-4 w-4 text-green-400" />
                        <span className="text-gray-300 dark:text-gray-400">Hotline:</span>
                        <a href="tel:0393643137" className="font-medium text-green-400 hover:text-green-300 transition-colors">
                            0393.643.137
                        </a>
                    </div>
                    
                    <div className="hidden md:flex items-center gap-2">
                        <MapPinIcon className="h-4 w-4 text-green-400" />
                        <span className="text-gray-300 dark:text-gray-400">Địa chỉ:</span>
                        <span className="font-medium text-white dark:text-gray-200">05 Phạm Ngũ Lão, Phường Bình Phước</span>
                    </div>
                    
                    {/* Theme toggle */}
                    <div className="flex items-center ml-4">
                        <span className="text-gray-300 dark:text-gray-400 text-xs mr-2 hidden sm:inline">Chế độ:</span>
                        <button
                            onClick={toggleTheme}
                            className="relative p-2 rounded-lg bg-white/20 hover:bg-white/30 dark:bg-gray-700/50 dark:hover:bg-gray-600/50 transition-all duration-200 hover:scale-105 text-white border border-white/20 dark:border-gray-600/50 group"
                            title={`Hiện tại: ${isDark ? 'Chế độ tối' : 'Chế độ sáng'} - Click để chuyển`}
                        >
                            <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
                            
                            {/* Tooltip */}
                            <div className="absolute bottom-full right-0 mb-2 px-2 py-1 bg-gray-800 dark:bg-gray-700 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                                {isDark ? 'Chuyển sang sáng' : 'Chuyển sang tối'}
                                <div className="absolute top-full right-2 border-4 border-transparent border-t-gray-800 dark:border-t-gray-700"></div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopBar;