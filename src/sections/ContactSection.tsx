import React from 'react';
import { site } from '../config/site';

interface ContactSectionProps {
  /** The /contact page uses this section as its main heading. */
  titleAs?: 'h1' | 'h2';
}

const ContactSection: React.FC<ContactSectionProps> = ({ titleAs: Title = 'h2' }) => (
  <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-16 md:py-28">
    <div className="shell grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Title id="contact-title" className={Title === 'h1' ? 'page-title' : 'section-title'}>문의</Title>
        <p className="mt-5 leading-7 text-graphite">일반 문의는 이메일을 통해 연락해 주십시오.</p>
        <dl className="mt-8 space-y-5">
          <div>
            <dt className="text-sm text-graphite">전화</dt>
            <dd className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">
              <a href={site.phoneHref} className="hover:underline hover:decoration-2 hover:underline-offset-8">{site.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-graphite">이메일</dt>
            <dd className="mt-1 text-lg">
              <a href={`mailto:${site.email}`} className="underline decoration-1 underline-offset-4 hover:decoration-2">{site.email}</a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-graphite">주소</dt>
            <dd className="mt-1 text-lg">{site.address}</dd>
          </div>
        </dl>
      </div>
      <iframe
        className="h-96 w-full bg-mist grayscale lg:col-span-8 lg:h-[520px]"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d395.59267428524214!2d127.0434279403134!3d37.51401705998875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca40b3cbdc56b%3A0x54d51d419a46da86!2z7J2E7KeA7JeU7KeA64uI7Ja066eB7KKF7ZWp6rG07LaV7IKs7IKs66y07IaM!5e0!3m2!1sko!2skr!4v1685518521475!5m2!1sko!2skr"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="을지엔지니어링 종합건축사사무소 위치 지도"
      />
    </div>
  </section>
);

export default ContactSection;
