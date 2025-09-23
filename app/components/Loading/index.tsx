"use client"
import React from 'react';

interface LoadingProps {
    size?: 'small' | 'medium' | 'large';
    text?: string;
    className?: string;
}

const Loading: React.FC<LoadingProps> = ({ 
    size = 'medium', 
    text = 'Đang tải...', 
    className = '' 
}) => {
    const sizeClasses = {
        small: 'w-4 h-4',
        medium: 'w-8 h-8',
        large: 'w-12 h-12'
    };

    return (
        <div className={`flex flex-col items-center justify-center p-8 ${className}`}>
            <div className="relative">
                {/* Outer ring */}
                <div className={`${sizeClasses[size]} border-4 border-gray-300 border-t-purple-500 rounded-full animate-spin`}></div>
                
                {/* Inner ring */}
                <div className={`absolute inset-2 border-2 border-transparent border-b-blue-500 rounded-full animate-spin`} style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
            </div>
            
            {text && (
                <p className="mt-4 text-gray-300 text-sm animate-pulse">
                    {text}
                </p>
            )}
        </div>
    );
};

// Skeleton loader for content
export const SkeletonLoader: React.FC<{ className?: string }> = ({ className = '' }) => {
    return (
        <div className={`animate-pulse ${className}`}>
            <div className="bg-gray-300 rounded-lg h-4 mb-2"></div>
            <div className="bg-gray-300 rounded-lg h-4 mb-2 w-3/4"></div>
            <div className="bg-gray-300 rounded-lg h-4 w-1/2"></div>
        </div>
    );
};

// Section skeleton for lazy loading
export const SectionSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
    return (
        <div className={`py-16 ${className}`}>
            <div className="max-w-7xl mx-auto px-6">
                <div className="animate-pulse">
                    {/* Title skeleton */}
                    <div className="text-center mb-12">
                        <div className="bg-gray-300 rounded-lg h-8 w-64 mx-auto mb-4"></div>
                        <div className="bg-gray-300 rounded-lg h-4 w-96 mx-auto"></div>
                    </div>
                    
                    {/* Content skeleton */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white/10 rounded-2xl p-6">
                                <div className="bg-gray-300 rounded-lg h-32 mb-4"></div>
                                <div className="bg-gray-300 rounded-lg h-4 mb-2"></div>
                                <div className="bg-gray-300 rounded-lg h-4 w-3/4"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Loading;