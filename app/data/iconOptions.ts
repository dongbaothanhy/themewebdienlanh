import { PhoneIcon, WrenchScrewdriverIcon, CheckCircleIcon, ShieldCheckIcon, ClockIcon, UserGroupIcon, HomeIcon, Cog6ToothIcon, SunIcon } from '@heroicons/react/24/outline';

export const heroIconMap = {
  phone: PhoneIcon,
  wrench: WrenchScrewdriverIcon,
  check: CheckCircleIcon,
  shield: ShieldCheckIcon,
  clock: ClockIcon,
  users: UserGroupIcon,
  home: HomeIcon,
  cog: Cog6ToothIcon,
  sun: SunIcon,
} as const;

export type IconKey = keyof typeof heroIconMap;

export const iconOptions: Array<{ value: IconKey; label: string }> = [
  { value: 'phone', label: 'Điện thoại' },
  { value: 'wrench', label: 'Dụng cụ sửa chữa' },
  { value: 'check', label: 'Hoàn thành' },
  { value: 'shield', label: 'Khiên bảo vệ' },
  { value: 'clock', label: 'Đồng hồ' },
  { value: 'users', label: 'Nhóm người' },
  { value: 'home', label: 'Ngôi nhà' },
  { value: 'cog', label: 'Bánh răng' },
  { value: 'sun', label: 'Mặt trời' },
];
