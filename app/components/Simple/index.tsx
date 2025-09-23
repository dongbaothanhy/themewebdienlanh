"use client";

import { useHomeContent } from '../HomeContentProvider';
import { trackBusinessEvent } from '../Analytics/index';

const Simple = () => {
  const { content } = useHomeContent();
  const cta = content.ctaSection;

  const handleClick = () => {
    trackBusinessEvent.phoneCall('cta_section');
  };

  return (
    <div className="simple-bg relative">
      <div className="simpleone"></div>
      <div className="simpletwo"></div>
      <div className="simplethree"></div>
      <div className="simplefour"></div>
      <div className="simplefive"></div>
      <div className="mx-auto max-w-5xl py-24 px-6">
        <h3 className="text-center text-offwhite text-3xl lg:text-5xl font-semibold mb-6" style={{ whiteSpace: 'pre-line' }}>
          {cta.title}
        </h3>
        <p className="text-center text-bluish text-lg font-normal mb-8" style={{ whiteSpace: 'pre-line' }}>
          {cta.description}
        </p>
        <div className="flex justify-center">
          <a
            href={cta.buttonHref || 'tel:0393643137'}
            onClick={handleClick}
            className="text-xl font-semibold text-white py-4 px-6 lg:px-12 navbutton inline-flex items-center justify-center"
          >
            {cta.buttonLabel}
          </a>
        </div>
      </div>
      <div className="simplesix"></div>
      <div className="simpleseven"></div>
      <div className="simpleeight"></div>
      <div className="simplenine"></div>
      <div className="simpleten"></div>
    </div>
  );
};

export default Simple;
