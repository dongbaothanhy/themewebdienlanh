"use client"
import Image from 'next/image';
import { PhoneIcon, WrenchScrewdriverIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface workdata {
    icon: React.ComponentType<any>;
    heading: string;
    subheading: string;
    hiddenpara: string;
}

const workdata: workdata[] = [
    {
        icon: PhoneIcon,
        heading: 'Liên hệ tư vấn',
        subheading: 'Khách hàng liên hệ qua hotline hoặc website, chúng tôi sẽ tư vấn miễn phí và đưa ra giải pháp tối ưu nhất',
        hiddenpara: 'Đội ngũ kỹ thuật giàu kinh nghiệm sẽ tư vấn chi tiết về tình trạng thiết bị và đưa ra báo giá chính xác nhất.',
    },
    {
        icon: WrenchScrewdriverIcon,
        heading: 'Kiểm tra tại chỗ',
        subheading: 'Kỹ thuật viên đến tận nơi kiểm tra, đánh giá tình trạng thiết bị và đưa ra phương án sửa chữa phù hợp nhất',
        hiddenpara: 'Việc kiểm tra được thực hiện kỹ lưỡng, chuẩn đoán chính xác nguyên nhân hư hỏng để có giải pháp tối ưu.',
    },
    {
        icon: CheckCircleIcon,
        heading: 'Thực hiện dịch vụ',
        subheading: 'Tiến hành sửa chữa, lắp đặt hoặc bảo trì thiết bị với quy trình chuẩn, dụng cụ chuyên dụng và phụ tùng chính hãng',
        hiddenpara: 'Hoàn thành công việc với chất lượng cao, kiểm tra lại toàn bộ hệ thống và bảo hành dài hạn cho khách hàng.',
    },

]

const Work = () => {
    return (
        <div>
            <div className='mx-auto max-w-7xl mt-16 px-6 mb-20 relative'>
                <div className="radial-bgone hidden lg:block"></div>
                <div className='text-center mb-14'>
                    <h3 className='text-3xl md:text-5xl font-bold mb-3' style={{
                        color: 'var(--text-primary)'
                    }}>Quy trình làm việc</h3>
                    <p className='md:text-lg font-normal leading-8' style={{
                        color: 'var(--text-secondary)'
                    }}>Điện Lạnh Thanh Tú cam kết mang đến dịch vụ điện lạnh chuyên nghiệp và uy tín. <br /> Quy trình làm việc chuẩn, nhanh chóng và hiệu quả.</p>
                </div>

                <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-5 mt-32'>

                    {workdata.map((items, i) => (
                        <div className='card-b p-8' key={i}>
                            <div className='work-img-bg rounded-full flex justify-center absolute p-6'>
                                <items.icon className="h-11 w-11 text-white" />
                            </div>
                            <div>
                                <Image src={'/images/Work/bg-arrow.svg'} alt="arrow-bg" width={85} height={35} />
                            </div>
                            <h3 className='text-2xl text-offwhite font-semibold text-center mt-8'>{items.heading}</h3>
                            <p className='text-base font-normal text-bluish text-center mt-2'>{items.subheading}</p>
                            <span className="text-base font-normal m-0 text-bluish text-center hides">{items.hiddenpara}</span>
                        </div>
                    ))}

                </div>

            </div>
        </div>
    )
}

export default Work;
