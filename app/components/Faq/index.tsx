"use client";

import { Disclosure } from '@headlessui/react';
import { ChevronUpIcon } from '@heroicons/react/20/solid';
import { useHomeContent } from '../HomeContentProvider';

const Faq = () => {
  const { content } = useHomeContent();
  const faqs = content.faqs;
  const contact = content.contactInfo;

  return (
    <div className="my-20 px-6" id="contact-section">
      <h3 className="text-center text-3xl lg:text-5xl font-bold text-gray-900 dark:text-offwhite mb-3">Câu Hỏi Thường Gặp</h3>
      <p className="text-center lg:text-lg font-normal text-black dark:text-bluish">
        Giải đáp những thắc mắc phổ biến về dịch vụ điện lạnh, năng lượng mặt trời và điện dân dụng của Điện Lạnh Thanh Tú
      </p>

      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="w-full px-4 pt-16">
              {faqs.map((item) => (
                <div key={item.id} className="mx-auto w-full max-w-5xl rounded-2xl bg-white dark:bg-blue py-8 px-6 mb-5 shadow-lg dark:shadow-none">
                  <Disclosure>
                    {({ open }) => (
                      <>
                        <Disclosure.Button className="flex w-full justify-between rounded-lg text-gray-900 dark:text-offwhite sm:px-4 sm:py-2 text-left md:text-lg font-medium">
                          <div className="text-left">
                            <div className="text-xs text-purple-600 dark:text-purple-400 mb-1 font-normal">{item.category}</div>
                            <span>{item.question}</span>
                          </div>
                          <ChevronUpIcon className={`${open ? 'rotate-180 transform' : ''} h-5 w-5 text-purple-600 dark:text-purple-500 flex-shrink-0 ml-4`} />
                        </Disclosure.Button>
                        <Disclosure.Panel className="px-4 pt-4 pb-2 md:text-base text-black dark:text-bluish font-normal">
                          {item.answer}
                        </Disclosure.Panel>
                      </>
                    )}
                  </Disclosure>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 lg:mt-32">
            <div className="bg-white dark:bg-blue rounded-2xl p-8 mb-8 shadow-lg dark:shadow-none">
              <h4 className="text-2xl font-bold text-gray-900 dark:text-offwhite mb-6">Liên Hệ Điện Lạnh Thanh Tú</h4>
              <div className="space-y-4 text-black dark:text-bluish">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">📞</div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-offwhite">Hotline 24/7</p>
                    <p>{contact.hotline}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">📧</div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-offwhite">Email</p>
                    <p>{contact.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">📍</div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-offwhite">Địa chỉ</p>
                    <p>{contact.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <a
                href={contact.ctaHref || 'tel:0393643137'}
                className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-500 hover:to-purple-500 transition-all w-full inline-flex justify-center"
              >
                {contact.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
