"use client";

import { ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import defaultHomeContent, { HomeContent, ensureHomeContentIds } from '@/app/data/homeContent';

const STORAGE_KEY = 'home-content-settings';

type HomeContentContextValue = {
  content: HomeContent;
  updateContent: (nextContent: HomeContent) => void;
  resetContent: () => void;
  isHydrated: boolean;
};

const HomeContentContext = createContext<HomeContentContextValue | undefined>(undefined);

const isNonEmptyArray = <T,>(value: unknown): value is T[] => Array.isArray(value) && value.length > 0;

const mergeContent = (stored: Partial<HomeContent> | null): HomeContent => {
  if (!stored) {
    return ensureHomeContentIds(defaultHomeContent);
  }

  const merged: HomeContent = {
    banner: { ...defaultHomeContent.banner, ...(stored.banner ?? {}) },
    companyLogos: isNonEmptyArray(stored.companyLogos) ? stored.companyLogos : defaultHomeContent.companyLogos,
    workSteps: isNonEmptyArray(stored.workSteps) ? stored.workSteps : defaultHomeContent.workSteps,
    features: isNonEmptyArray(stored.features) ? stored.features : defaultHomeContent.features,
    services: isNonEmptyArray(stored.services) ? stored.services : defaultHomeContent.services,
    ctaSection: { ...defaultHomeContent.ctaSection, ...(stored.ctaSection ?? {}) },
    testimonials: isNonEmptyArray(stored.testimonials) ? stored.testimonials : defaultHomeContent.testimonials,
    blogPosts: isNonEmptyArray(stored.blogPosts) ? stored.blogPosts : defaultHomeContent.blogPosts,
    faqs: isNonEmptyArray(stored.faqs) ? stored.faqs : defaultHomeContent.faqs,
    contactInfo: { ...defaultHomeContent.contactInfo, ...(stored.contactInfo ?? {}) },
  };

  return ensureHomeContentIds(merged);
};

export const HomeContentProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<HomeContent>(defaultHomeContent);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const storedValue = window.localStorage.getItem(STORAGE_KEY);
      if (storedValue) {
        const parsed = JSON.parse(storedValue) as Partial<HomeContent>;
        setContent(mergeContent(parsed));
      }
    } catch (error) {
      console.warn('Không thể tải nội dung từ localStorage:', error);
      setContent(defaultHomeContent);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const persistContent = useCallback((nextContent: HomeContent) => {
    setContent(nextContent);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextContent));
    } catch (error) {
      console.warn('Không thể lưu nội dung vào localStorage:', error);
    }
  }, []);

  const resetContent = useCallback(() => {
    setContent(defaultHomeContent);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn('Không thể xóa nội dung khỏi localStorage:', error);
    }
  }, []);

  const value = useMemo(
    () => ({
      content,
      updateContent: persistContent,
      resetContent,
      isHydrated,
    }),
    [content, persistContent, resetContent, isHydrated]
  );

  return <HomeContentContext.Provider value={value}>{children}</HomeContentContext.Provider>;
};

export const useHomeContent = () => {
  const context = useContext(HomeContentContext);

  if (!context) {
    throw new Error('useHomeContent phải được sử dụng bên trong HomeContentProvider');
  }

  return context;
};
