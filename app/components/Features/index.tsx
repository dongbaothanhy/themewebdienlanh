import { ShieldCheckIcon, ClockIcon, UserGroupIcon } from "@heroicons/react/24/outline";

interface featuresdata {
    icon: React.ComponentType<any>;
    heading: string;
    subheading: string;
}

const featuresdata: featuresdata[] = [
    {
        icon: ShieldCheckIcon,
        heading: 'Dịch vụ uy tín',
        subheading: 'Đội ngũ kỹ thuật giàu kinh nghiệm với chứng chỉ chuyên môn',
    },
    {
        icon: ClockIcon,
        heading: 'Hỗ trợ 24/7',
        subheading: 'Sẵn sàng hỗ trợ khách hàng mọi lúc, kể cả ngày lễ',
    },
    {
        icon: UserGroupIcon,
        heading: 'Tư vấn miễn phí',
        subheading: 'Khảo sát và tư vấn giải pháp tốt nhất không tính phí',
    },
]

const Features = () => {
    return (
        <div className="mx-auto max-w-7xl my-0 md:my-40 pt-36 px-6 relative" id="about-section">
            <div className="radial-bg hidden lg:block"></div>
            <div className="grid lg:grid-cols-2 gap-x-4 gap-y-4">
                {/* Column-1 */}
                <div>
                    <h3 className="feature-font text-lg font-semibold mb-4 text-center md:text-start">ƯU ĐIỂM</h3>
                    <h2 className="text-gray-900 dark:text-offwhite text-3xl lg:text-5xl font-semibold leading-snug mb-6 text-center md:text-start">Dịch vụ điện lạnh tin cậy nhất</h2>
                    <p className="lg:text-lg font-normal text-black dark:text-bluish text-center md:text-start">Điện Lạnh Thanh Tú tự hào là đơn vị hàng đầu trong lĩnh vực điện lạnh với hơn 10 năm kinh nghiệm. Chúng tôi cam kết mang đến dịch vụ chất lượng cao, giá cả hợp lý và sự hài lòng tuyệt đối cho khách hàng.</p>
                </div>
                {/* Column-2 */}
                <div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-4 lg:-mr-56">
                        {featuresdata.map((items, i) => (
                            <div className="bg-white dark:bg-blue py-10 pr-12 pl-6 rounded-lg shadow-lg dark:shadow-none" key={i}>
                                <div className="rounded-full gg h-16 w-16 flex items-center justify-center mb-10">
                                    <items.icon className="h-8 w-8 text-white dark:text-white" />
                                </div>
                                <h5 className="text-gray-900 dark:text-offwhite text-lg font-medium mb-4">{items.heading}</h5>
                                <p className="text-black dark:text-lightblue text-sm font-normal">{items.subheading}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Features;