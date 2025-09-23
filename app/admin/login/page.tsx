"use client";

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const DEFAULT_USERNAME = process.env.NEXT_PUBLIC_ADMIN_USERNAME || 'admin';
const DEFAULT_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';

const LoginPage = () => {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const isAuthenticated = window.localStorage.getItem('adminAuthenticated') === 'true';
    if (isAuthenticated) {
      router.replace('/admin');
    }
  }, [router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (username === DEFAULT_USERNAME && password === DEFAULT_PASSWORD) {
      window.localStorage.setItem('adminAuthenticated', 'true');
      router.replace('/admin');
    } else {
      setError('Tên đăng nhập hoặc mật khẩu không chính xác. Vui lòng thử lại.');
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl dark:bg-slate-900">
        <h1 className="mb-6 text-2xl font-semibold text-gray-900 dark:text-white">Đăng nhập quản trị</h1>
        <p className="mb-6 text-sm text-gray-600 dark:text-gray-300">
          Sử dụng tài khoản quản trị để truy cập và chỉnh sửa nội dung trang chủ.
        </p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
              Tên đăng nhập
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              placeholder="Nhập tên đăng nhập"
              autoComplete="username"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-200">
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              placeholder="Nhập mật khẩu"
              autoComplete="current-password"
              required
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 font-semibold text-white transition hover:from-purple-700 hover:to-blue-700"
          >
            Đăng nhập
          </button>
        </form>
        <div className="mt-6 text-xs text-gray-500 dark:text-gray-400">
          <p>
            Mặc định: <strong>{DEFAULT_USERNAME}</strong> / <strong>{DEFAULT_PASSWORD}</strong>. Hãy thay đổi sau khi đăng nhập.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
