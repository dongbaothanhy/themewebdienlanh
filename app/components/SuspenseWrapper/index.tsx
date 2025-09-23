"use client";
import { Suspense } from "react";

interface SuspenseWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const SuspenseWrapper = ({ children, fallback }: SuspenseWrapperProps) => {
  return (
    <Suspense fallback={fallback || <div>Loading...</div>}>{children}</Suspense>
  );
};

export default SuspenseWrapper;
