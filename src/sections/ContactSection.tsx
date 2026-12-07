import React from 'react';
import { site } from '../config/site';

interface ContactInfoItemProps {
  dt: string;
  dd: React.ReactNode;
  aosDelay?: string;
}

const ContactInfoItem: React.FC<ContactInfoItemProps> = ({ dt, dd, aosDelay }) => (
  <li
    className="mb-4 p-4 bg-white shadow rounded"
    data-aos="fade-up"
    data-aos-offset="200"
    data-aos-duration="1000"
    data-aos-delay={aosDelay || "0"}
    data-aos-easing="ease-in-sine"
  >
    <dl>
      <dt className="font-bold text-blue-600 mb-1">{dt}</dt>
      <dd className="text-gray-700">{dd}</dd>
    </dl>
  </li>
);

interface ContactSectionProps {
  /** The /contact page uses this section as its main heading. */
  titleAs?: 'h1' | 'h3';
}

const ContactSection: React.FC<ContactSectionProps> = ({ titleAs: Title = 'h3' }) => {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-12 bg-gray-100 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="sec-tit mb-8 text-center md:text-left" data-aos="fade-right">
          <span className="block w-10 h-1 bg-blue-600 mb-2 mx-auto md:mx-0"></span>
          <div className="h3-tit">
            <Title id="contact-title" className="text-3xl font-bold text-gray-800">CONTACT</Title>
            <p className="text-gray-600">일반 문의는 이메일을 통해 연락해주십시오.</p>
          </div>
        </div>

        <div className="inner">
          <ul className="company-info grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <ContactInfoItem dt="ADDRESS" dd={site.address} />
            <ContactInfoItem dt="EMAIL" dd={<a href={`mailto:${site.email}`} className="hover:text-blue-500">{site.email}</a>} aosDelay="150" />
            <ContactInfoItem dt="TEL" dd={<a href={site.phoneHref} className="hover:text-blue-500">{site.phone}</a>} aosDelay="300" />
          </ul>

          <div className="map-wrap bg-white p-8 rounded-lg shadow-lg" data-aos="fade-left">
            <div className="right flex items-stretch">
              <iframe
                className="w-full h-96 lg:h-[500px] rounded-md"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d395.59267428524214!2d127.0434279403134!3d37.51401705998875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca40b3cbdc56b%3A0x54d51d419a46da86!2z7J2E7KeA7JeU7KeA64uI7Ja066eB7KKF7ZWp6rG07LaV7IKs7IKs66y07IaM!5e0!3m2!1sko!2skr!4v1685518521475!5m2!1sko!2skr"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="을지엔지니어링 종합건축사사무소 위치 지도"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
