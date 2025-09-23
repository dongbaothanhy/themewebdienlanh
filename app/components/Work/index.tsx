"use client";

import Image from 'next/image';
import { heroIconMap } from '@/app/data/iconOptions';
import { useHomeContent } from '../HomeContentProvider';

const Work = () => {
  const { content } = useHomeContent();
  const steps = content.workSteps;

  return (
    <div>
      <div className="mx-auto max-w-7xl mt-16 px-6 mb-20 relative">
        <div className="radial-bgone hidden lg:block"></div>
        <div className="text-center mb-14">
          <h3 className="text-3xl md:text-5xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            Quy trình làm việc
          </h3>
          <p className="md:text-lg font-normal leading-8" style={{ color: 'var(--text-secondary)' }}>
            Điện Lạnh Thanh Tú cam kết mang đến dịch vụ điện lạnh chuyên nghiệp và uy tín. <br /> Quy trình làm việc chuẩn, nhanh
            chóng và hiệu quả.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-5 mt-32">
          {steps.map((step) => {
            const IconComponent = heroIconMap[step.icon as keyof typeof heroIconMap] ?? heroIconMap.check;

            return (
              <div className="card-b p-8" key={step.id}>
                <div className="work-img-bg rounded-full flex justify-center absolute p-6">
                  <IconComponent className="h-11 w-11 text-white" />
                </div>
                <div>
                  <Image src={'/images/Work/bg-arrow.svg'} alt="arrow-bg" width={85} height={35} />
                </div>
                <h3 className="text-2xl text-offwhite font-semibold text-center mt-8" style={{ whiteSpace: 'pre-line' }}>
                  {step.heading}
                </h3>
                <p className="text-base font-normal text-bluish text-center mt-2" style={{ whiteSpace: 'pre-line' }}>
                  {step.subheading}
                </p>
                <span className="text-base font-normal m-0 text-bluish text-center hides" style={{ whiteSpace: 'pre-line' }}>
                  {step.hiddenpara}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Work;
