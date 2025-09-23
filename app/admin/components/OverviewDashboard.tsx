'use client'
import { 
  EyeIcon, 
  UserGroupIcon, 
  PhoneIcon, 
  EnvelopeIcon,
  ChartBarIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

export default function OverviewDashboard() {
  // TODO(stagewise): Replace with real data from analytics/database
  const stats = [
    {
      label: 'Lượt xem trang',
      value: '12,345',
      change: '+12%',
      changeType: 'increase',
      icon: EyeIcon
    },
    {
      label: 'Liên hệ mới',
      value: '89',
      change: '+5%',
      changeType: 'increase',
      icon: UserGroupIcon
    },
    {
      label: 'Cuộc gọi',
      value: '234',
      change: '+8%',
      changeType: 'increase',
      icon: PhoneIcon
    },
    {
      label: 'Email',
      value: '67',
      change: '+3%',
      changeType: 'increase',
      icon: EnvelopeIcon
    }
  ];

  const recentActivities = [
    {
      id: 1,
      action: 'Cập nhật thông tin công ty',
      time: '1 giờ trước',
      user: 'Admin'
    },
    {
      id: 2,
      action: 'Cập nhật cấu hình SEO',
      time: '2 giờ trước',
      user: 'Admin'
    },
    {
      id: 3,
      action: 'Thêm bài viết blog mới',
      time: '3 giờ trước',
      user: 'Admin'
    },
    {
      id: 4,
      action: 'Cập nhật bảng giá dịch vụ',
      time: '4 giờ trước',
      user: 'Admin'
    },
    {
      id: 2,
      action: 'Thêm bài viết mới',
      time: '5 giờ trước',
      user: 'Admin'
    },
    {
      id: 3,
      action: 'Cập nhật thông tin liên hệ',
      time: '1 ngày trước',
      user: 'Admin'
    },
    {
      id: 4,
      action: 'Chỉnh sửa banner trang chủ',
      time: '2 ngày trước',
      user: 'Admin'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-violet-500 to-cyan-500 rounded-lg p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Chào mừng trở lại!</h2>
        <p className="text-blue-100">
          Quản lý nội dung website Điện Lạnh Thanh Tú
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-sm ${
                    stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} so với tháng trước
                  </p>
                </div>
                <div className="bg-gradient-to-r from-violet-500 to-cyan-500 p-3 rounded-full">
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <ChartBarIcon className="h-5 w-5 mr-2 text-blue-600" />
            Thao tác nhanh
          </h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Cập nhật banner</div>
              <div className="text-sm text-gray-500">Thay đổi hình ảnh và nội dung banner</div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Thêm bài viết</div>
              <div className="text-sm text-gray-500">Tạo bài viết mới cho blog</div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Cập nhật giá dịch vụ</div>
              <div className="text-sm text-gray-500">Chỉnh sửa bảng giá các dịch vụ</div>
            </button>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <ClockIcon className="h-5 w-5 mr-2 text-blue-500" />
            Hoạt động gần đây
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    {activity.action}
                  </p>
                  <p className="text-xs text-gray-500">
                    {activity.time} • {activity.user}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Info */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin hệ thống</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-600">Phiên bản:</span>
            <span className="ml-2 text-gray-900">v1.0.0</span>
          </div>
          <div>
            <span className="font-medium text-gray-600">Cập nhật cuối:</span>
            <span className="ml-2 text-gray-900">Hôm nay</span>
          </div>
          <div>
            <span className="font-medium text-gray-600">Trạng thái:</span>
            <span className="ml-2 text-green-600">Hoạt động bình thường</span>
          </div>
        </div>
      </div>
    </div>
  );
}