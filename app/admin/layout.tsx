import "./admin-styles.css";
import AdminThemeClient from "./AdminThemeClient.tsx";

export const metadata = {
  title: "Admin CMS - Điện Lạnh Thanh Tú",
  description: "Trang quản trị nội dung website Điện Lạnh Thanh Tú",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AdminThemeClient />
      <div className="admin-body bg-gray-50">
        <div className="admin-container min-h-screen">{children}</div>
      </div>
    </>
  );
}
