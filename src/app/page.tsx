'use client';

import { FaqUi } from '../components/HomePage/FAQ/ui/faq.ui';
import { Courses } from '../components/HomePage/TopСourse';
import { WhyUs } from '../components/HomePage/WhyUs';
import { SiteHero } from './layout/site-hero';

export default function HomePage() {
  return (
    <div className="">
      <div className="mb-[110px]">
        <SiteHero />
      </div>
      <div className="mb-[110px]">
        <Courses />
      </div>
      <div className="mb-[110px]">
        <WhyUs />
      </div>
      <div className="mb-[110px]">
        <FaqUi />
      </div>
    </div>
  );
}
