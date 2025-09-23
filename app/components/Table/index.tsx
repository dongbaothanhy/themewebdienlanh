"use client";

import Image from 'next/image';
import { heroIconMap } from '@/app/data/iconOptions';
import { useHomeContent } from '../HomeContentProvider';

const Table = () => {
  const { content } = useHomeContent();
  const serviceData = content.services;

  return (
    <>
      <div className="mx-auto max-w-7xl pt-40 px-6" id="services-section">
        <div className="table-b bg-white dark:bg-navyblue p-8 overflow-x-auto">
          <h3 className="text-gray-900 dark:text-offwhite text-2xl">Bảng Giá Dịch Vụ Điện Lạnh</h3>
          <p className="text-black dark:text-bluish mt-2 mb-6">Giá tham khảo - Báo giá chính xác sau khi kiểm tra thiết bị</p>
          <table className="table-auto w-full mt-10">
            <thead>
              <tr className="text-white bg-darkblue dark:bg-darkblue rounded-lg">
                <th className="px-4 py-4 font-normal">#</th>
                <th className="px-4 py-4 text-start font-normal">DỊCH VỤ</th>
                <th className="px-4 py-4 font-normal">GIÁ TỪ</th>
                <th className="px-4 py-4 font-normal">BẢO HÀNH</th>
                <th className="px-4 py-4 font-normal">TRẠNG THÁI</th>
              </tr>
            </thead>
            <tbody>
              {serviceData.map((service, index) => {
                const IconComponent = heroIconMap[service.icon as keyof typeof heroIconMap] ?? heroIconMap.wrench;

                return (
                  <tr key={service.id} className="border-b border-b-gray-200 dark:border-b-darkblue">
                    <td className="px-4 py-6 text-center text-gray-900 dark:text-white">{index + 1}</td>
                    <td className="px-4 py-6 text-gray-900 dark:text-white flex items-center justify-start gap-5">
                      <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-full">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-left">
                        <div className="font-semibold">{service.service}</div>
                        <div className="text-sm text-black dark:text-bluish" style={{ whiteSpace: 'pre-line' }}>
                          {service.description}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-6 text-center text-gray-900 dark:text-white font-semibold">{service.priceFrom}</td>
                    <td className="px-4 py-6 text-center text-green">{service.warranty}</td>
                    <td className={`px-4 py-6 text-center font-medium ${service.status === 'Sẵn sàng' ? 'text-green' : 'text-bluish'}`}>
                      {service.status}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="mt-6 text-center">
            <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-500 transition-all">
              Liên hệ báo giá chi tiết
            </button>
          </div>
        </div>
      </div>
      <Image src={'/images/Table/Untitled.svg'} alt="ellipse" width={2460} height={102} className="md:mb-40 md:-mt-6" />
    </>
  );
};

export default Table;
