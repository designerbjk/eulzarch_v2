import React from 'react';
import { MessageCircle } from 'lucide-react';
import ConsultationForm from '../components/ConsultationForm';
import { secondaryButtonClass } from '../components/styles';
import { site } from '../config/site';

interface ContactSectionProps {
  /** The /contact page uses this section as its main heading. */
  titleAs?: 'h1' | 'h2';
}

const ContactSection: React.FC<ContactSectionProps> = ({ titleAs: Title = 'h2' }) => (
  <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-16 md:py-28">
    <div className="shell">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Title id="contact-title" className={Title === 'h1' ? 'page-title' : 'section-title'}>문의</Title>
          <p className="mt-5 leading-7 text-graphite">
            전화·이메일 또는 아래 간편 상담 양식으로 건물 주소나 지번을 알려 주시면 건축물대장과 토지이용계획을 확인하고 무료로 상담해 드립니다.
          </p>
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
          {site.kakaoChannelUrl && (
            <div className="mt-6">
              <a
                href={site.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${secondaryButtonClass} gap-2`}
              >
                <MessageCircle aria-hidden="true" size={18} />
                카카오톡 채널 상담 (새 창)
              </a>
            </div>
          )}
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

      <div className="mt-14 grid gap-8 border-t border-line pt-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="text-xl font-semibold text-ink">간편 상담 작성</h2>
          <p className="mt-3 text-sm leading-6 text-graphite">
            상담 유형과 건물 주소(지번), 문의 내용을 적으면 이메일 작성 창에 바로 채워지거나 문자·카카오톡 붙여넣기용 문안으로 정리됩니다.
          </p>
        </div>
        <div className="lg:col-span-8">
          <ConsultationForm idPrefix={Title === 'h1' ? 'contact-page' : 'home-contact'} />
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
