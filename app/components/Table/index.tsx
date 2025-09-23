import Image from "next/image";
import { WrenchScrewdriverIcon, HomeIcon, Cog6ToothIcon, SunIcon } from '@heroicons/react/24/outline';

interface ServiceTable {
    index: number;
    service: string;
    description: string;
    priceFrom: string;
    warranty: string;
    status: string;
    icon: React.ComponentType<any>;
}

const serviceData: ServiceTable[] = [
    {
        index: 1,
        service: "Sửa chữa máy lạnh",
        description: "Vệ sinh, bảo trì, sửa chữa máy lạnh các loại",
        priceFrom: "200.000đ",
        warranty: "6 tháng",
        status: "Sẵn sàng",
        icon: WrenchScrewdriverIcon,
    },
    {
        index: 2,
        service: "Sửa chữa tủ lạnh",
        description: "Sửa chữa, thay thế linh kiện tủ lạnh",
        priceFrom: "150.000đ",
        warranty: "3 tháng", 
        status: "Sẵn sàng",
        icon: HomeIcon,
    },
    {
        index: 3,
        service: "Sửa chữa máy giặt",
        description: "Bảo trì, sửa chữa máy giặt các hãng",
        priceFrom: "180.000đ",
        warranty: "3 tháng",
        status: "Sẵn sàng",
        icon: Cog6ToothIcon,
    },
    {
        index: 4,
        service: "Lắp đặt năng lượng mặt trời",
        description: "Hệ thống nước nóng năng lượng mặt trời",
        priceFrom: "5.000.000đ",
        warranty: "2 năm",
        status: "Tư vấn",
        icon: SunIcon,
    },
]

const Table = () => {
    return (
        <>
            <div className='mx-auto max-w-7xl pt-40 px-6' id="services-section">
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
                            {serviceData.map((items, i) => (
                                <tr key={i} className="border-b border-b-gray-200 dark:border-b-darkblue">
                                    <td className="px-4 py-6 text-center text-gray-900 dark:text-white">{items.index}</td>
                                    <td className="px-4 py-6 text-gray-900 dark:text-white flex items-center justify-start gap-5">
                                        <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-2 rounded-full">
                                            <items.icon className="h-6 w-6 text-white" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-semibold">{items.service}</div>
                                            <div className="text-sm text-black dark:text-bluish">{items.description}</div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-6 text-center text-gray-900 dark:text-white font-semibold">{items.priceFrom}</td>
                                    <td className="px-4 py-6 text-center text-green">{items.warranty}</td>
                                    <td className={`px-4 py-6 text-center font-medium ${items.status === 'Sẵn sàng' ? 'text-green' : 'text-bluish'}`}>
                                        {items.status}
                                    </td>
                                </tr>
                            ))}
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
    )
}

export default Table;