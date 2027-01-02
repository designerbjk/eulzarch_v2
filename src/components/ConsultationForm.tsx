import React, { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Phone } from 'lucide-react';
import { site } from '../config/site';
import { fieldClass, primaryButtonClass, secondaryButtonClass } from './styles';

const consultationTypes = [
  '신축·규모검토',
  '용도변경·대수선',
  '위반건축물 양성화·추인',
  '공사감리·발주',
  '설계비·계약 문의',
  '기타 건축 상담',
] as const;

type ConsultationType = (typeof consultationTypes)[number];

const mapCategoryToType = (category?: string): ConsultationType => {
  switch (category) {
    case '위반건축물':
      return '위반건축물 양성화·추인';
    case '용도변경·대수선':
      return '용도변경·대수선';
    case '공사감리':
      return '공사감리·발주';
    case '설계비·계약':
      return '설계비·계약 문의';
    case '건축 규모':
    case '주택':
    case '창고·숙박':
      return '신축·규모검토';
    default:
      return '기타 건축 상담';
  }
};

interface ConsultationFormProps {
  defaultCategory?: string;
  /** 블로그 글 하단에서 사용할 때 참조 글 제목을 문의 문안에 함께 넣습니다. */
  contextTitle?: string;
  idPrefix?: string;
  addressPlaceholder?: string;
  messagePlaceholder?: string;
}

const ConsultationForm: React.FC<ConsultationFormProps> = ({
  defaultCategory,
  contextTitle,
  idPrefix = 'consult',
  addressPlaceholder = '예: 서울시 강남구 삼성동 10-9 (지번을 알려주시면 대장·토지이용계획을 미리 확인합니다)',
  messagePlaceholder = '예: 1층 근린생활시설 카페 용도변경 가능 여부, 주차·소방 기준 확인 요청',
}) => {
  const [consultType, setConsultType] = useState<ConsultationType>(() => mapCategoryToType(defaultCategory));
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const trimmedAddress = address.trim();
  const trimmedContact = contact.trim();
  const trimmedMessage = message.trim();

  const subject = `[건축 상담] ${consultType}${trimmedAddress ? ` · ${trimmedAddress}` : ''}`;
  const summaryLines = [
    `[${site.companyName} 간편 상담 문의]`,
    `- 상담 유형: ${consultType}`,
    `- 건물 주소/지번: ${trimmedAddress || '(미입력)'}`,
    `- 연락처: ${trimmedContact || '(미입력)'}`,
    ...(contextTitle ? [`- 참고 글: ${contextTitle}`] : []),
    '',
    '[문의 내용]',
    trimmedMessage || '(전화·회신 시 상세 내용을 말씀드리겠습니다.)',
  ];
  const summaryText = summaryLines.join('\n');
  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = summaryText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (!copied) throw new Error('Copy failed');
      }
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 4000);
    } catch {
      setCopyStatus('failed');
    }
  };

  return (
    <div className="border border-line bg-white p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-type`} className="block text-sm font-semibold text-ink">
            상담 유형
          </label>
          <select
            id={`${idPrefix}-type`}
            value={consultType}
            onChange={(event) => setConsultType(event.target.value as ConsultationType)}
            className={fieldClass}
          >
            {consultationTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-contact`} className="block text-sm font-semibold text-ink">
            연락처 (전화번호 또는 이메일)
          </label>
          <input
            id={`${idPrefix}-contact`}
            type="text"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            placeholder="예: 010-0000-0000"
            autoComplete="tel"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-address`} className="block text-sm font-semibold text-ink">
            건물 주소 또는 지번
          </label>
          <input
            id={`${idPrefix}-address`}
            type="text"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder={addressPlaceholder}
            autoComplete="street-address"
            className={fieldClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-message`} className="block text-sm font-semibold text-ink">
            간단 문의 내용
          </label>
          <textarea
            id={`${idPrefix}-message`}
            rows={3}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={messagePlaceholder}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a href={mailtoHref} className={primaryButtonClass}>
          <Mail aria-hidden="true" size={18} />
          이메일 앱으로 보내기
        </a>
        <button type="button" onClick={handleCopy} className={`${secondaryButtonClass} gap-2`}>
          {copyStatus === 'copied' ? (
            <>
              <Check aria-hidden="true" size={18} />
              상담 내용 복사됨
            </>
          ) : (
            <>
              <Copy aria-hidden="true" size={18} />
              상담 내용 복사
            </>
          )}
        </button>
        <a href={site.phoneHref} className={`${secondaryButtonClass} gap-2`}>
          <Phone aria-hidden="true" size={18} />
          전화 상담 {site.phone}
        </a>
        {site.kakaoChannelUrl && (
          <a
            href={site.kakaoChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${secondaryButtonClass} gap-2`}
          >
            <MessageCircle aria-hidden="true" size={18} />
            카카오톡 상담 (새 창)
          </a>
        )}
      </div>

      <p className="mt-3 text-xs leading-5 text-graphite">
        입력하신 내용은 별도 서버에 저장되지 않으며, 이메일 앱 작성 창에 자동으로 채워지거나 문자·카카오톡·이메일 붙여넣기용으로 복사됩니다.
      </p>

      <div role="status" aria-live="polite" className="mt-2 min-h-5 text-sm font-semibold text-ink">
        {copyStatus === 'copied' && '상담 내용을 복사했습니다. 문자·카카오톡·이메일에 붙여넣어 보내실 수 있습니다.'}
        {copyStatus === 'failed' && '자동 복사에 실패했습니다. 이메일 앱으로 보내기 또는 전화 상담을 이용해 주세요.'}
      </div>
    </div>
  );
};

export default ConsultationForm;
