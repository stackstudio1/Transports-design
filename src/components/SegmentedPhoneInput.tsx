import React, { useState, useEffect, useRef } from 'react';

interface SegmentedPhoneInputProps {
  value: string;
  onChange: (fullPhoneNumber: string) => void;
  required?: boolean;
  className?: string;
  isDarkTheme?: boolean;
}

const COUNTRY_CODES = [
  { code: '+91', country: 'IN', label: 'India (+91)' },
  { code: '+1', country: 'US', label: 'USA / Canada (+1)' },
  { code: '+44', country: 'UK', label: 'UK (+44)' },
  { code: '+971', country: 'AE', label: 'UAE (+971)' },
  { code: '+61', country: 'AU', label: 'Australia (+61)' },
  { code: '+49', country: 'DE', label: 'Germany (+49)' },
  { code: '+65', country: 'SG', label: 'Singapore (+65)' },
];

export const SegmentedPhoneInput: React.FC<SegmentedPhoneInputProps> = ({
  value,
  onChange,
  required = false,
  className = '',
  isDarkTheme = true,
}) => {
  // Parse incoming value into 3 sections: countryCode, section1 (first 5 digits), section2 (remaining digits)
  const parsePhone = (val: string) => {
    let countryCode = '+91';
    let clean = (val || '').trim();

    // Check if starts with a known country code
    for (const c of COUNTRY_CODES) {
      if (clean.startsWith(c.code)) {
        countryCode = c.code;
        clean = clean.slice(c.code.length).trim();
        break;
      }
    }

    // Strip non-digits
    const digits = clean.replace(/\D/g, '');
    const sec1 = digits.slice(0, 5);
    const sec2 = digits.slice(5, 10);

    return { countryCode, sec1, sec2 };
  };

  const initial = parsePhone(value);
  const [countryCode, setCountryCode] = useState(initial.countryCode);
  const [section1, setSection1] = useState(initial.sec1);
  const [section2, setSection2] = useState(initial.sec2);

  const sec1Ref = useRef<HTMLInputElement>(null);
  const sec2Ref = useRef<HTMLInputElement>(null);

  // Sync internal state when external value changes significantly
  useEffect(() => {
    const parsed = parsePhone(value);
    setCountryCode(parsed.countryCode);
    setSection1(parsed.sec1);
    setSection2(parsed.sec2);
  }, [value]);

  const notifyChange = (newCc: string, newSec1: string, newSec2: string) => {
    const full = `${newCc} ${newSec1}${newSec2 ? ' ' + newSec2 : ''}`.trim();
    onChange(full);
  };

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCc = e.target.value;
    setCountryCode(newCc);
    notifyChange(newCc, section1, section2);
  };

  const handleSection1Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    
    // If user pasted a full 10-digit number into section 1
    if (raw.length > 5) {
      const s1 = raw.slice(0, 5);
      const s2 = raw.slice(5, 10);
      setSection1(s1);
      setSection2(s2);
      notifyChange(countryCode, s1, s2);
      if (sec2Ref.current) {
        sec2Ref.current.focus();
      }
      return;
    }

    setSection1(raw);
    notifyChange(countryCode, raw, section2);

    // Auto-advance to section 2 when 5 digits are filled
    if (raw.length === 5 && sec2Ref.current) {
      sec2Ref.current.focus();
    }
  };

  const handleSection2Change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 5);
    setSection2(raw);
    notifyChange(countryCode, section1, raw);
  };

  const handleSection2KeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // If backspace is pressed on empty section 2, jump back to section 1
    if (e.key === 'Backspace' && section2.length === 0 && sec1Ref.current) {
      sec1Ref.current.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text');
    const digits = pasted.replace(/\D/g, '');
    if (digits.length >= 10) {
      e.preventDefault();
      // If starts with 91 and has 12 digits
      let bodyDigits = digits;
      if (digits.startsWith('91') && digits.length === 12) {
        bodyDigits = digits.slice(2);
      }
      const s1 = bodyDigits.slice(0, 5);
      const s2 = bodyDigits.slice(5, 10);
      setSection1(s1);
      setSection2(s2);
      notifyChange(countryCode, s1, s2);
      if (sec2Ref.current) {
        sec2Ref.current.focus();
      }
    }
  };

  const boxBg = isDarkTheme ? 'bg-[#181C26] text-white border-white/15' : 'bg-white text-[#121212] border-[#121212]/15';

  return (
    <div className={`space-y-1.5 ${className}`}>
      {/* 3 Separate Window Boxes */}
      <div className="grid grid-cols-12 gap-2 items-center" onPaste={handlePaste}>
        {/* Window 1: Country Code Window */}
        <div className="col-span-4 sm:col-span-3 relative">
          <label className="text-[9px] font-mono uppercase tracking-wider text-[#9CA3AF] block mb-1">
            Code
          </label>
          <div className="relative">
            <select
              value={countryCode}
              onChange={handleCountryChange}
              className={`w-full px-2.5 py-2.5 sm:py-3 ${boxBg} border rounded-xl text-xs sm:text-sm font-mono font-bold focus:outline-none focus:border-[#E5A910] focus:ring-1 focus:ring-[#E5A910] transition-colors cursor-pointer appearance-none shadow-sm text-center`}
              title="Select Country Code"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code} className="bg-[#181C26] text-white">
                  {c.code} ({c.country})
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-[#9CA3AF] text-[10px]">
              ▼
            </div>
          </div>
        </div>

        {/* Window 2: First Section (5 digits) */}
        <div className="col-span-4 sm:col-span-4 relative">
          <label className="text-[9px] font-mono uppercase tracking-wider text-[#9CA3AF] block mb-1">
            Part 1 (5 Digits)
          </label>
          <input
            ref={sec1Ref}
            type="tel"
            inputMode="numeric"
            maxLength={5}
            value={section1}
            onChange={handleSection1Change}
            placeholder="91500"
            required={required}
            className={`w-full px-3 py-2.5 sm:py-3 ${boxBg} border rounded-xl text-xs sm:text-sm font-mono font-bold tracking-widest text-center focus:outline-none focus:border-[#E5A910] focus:ring-1 focus:ring-[#E5A910] transition-colors shadow-sm`}
          />
        </div>

        {/* Separator dash */}
        <div className="hidden sm:flex col-span-1 justify-center items-center pt-4 text-[#9CA3AF] font-bold">
          ─
        </div>

        {/* Window 3: Second Section (5 digits) */}
        <div className="col-span-4 sm:col-span-4 relative">
          <label className="text-[9px] font-mono uppercase tracking-wider text-[#9CA3AF] block mb-1">
            Part 2 (5 Digits)
          </label>
          <input
            ref={sec2Ref}
            type="tel"
            inputMode="numeric"
            maxLength={5}
            value={section2}
            onChange={handleSection2Change}
            onKeyDown={handleSection2KeyDown}
            placeholder="00642"
            required={required}
            className={`w-full px-3 py-2.5 sm:py-3 ${boxBg} border rounded-xl text-xs sm:text-sm font-mono font-bold tracking-widest text-center focus:outline-none focus:border-[#E5A910] focus:ring-1 focus:ring-[#E5A910] transition-colors shadow-sm`}
          />
        </div>
      </div>

      {/* Helper caption */}
      <div className="flex items-center justify-between text-[10px] font-mono text-[#9CA3AF] px-1">
        <span>3-Section Format: [Code] [5 Digits] [5 Digits]</span>
        <span className={section1.length === 5 && section2.length === 5 ? 'text-emerald-400 font-bold' : ''}>
          {section1.length + section2.length}/10 Digits
        </span>
      </div>
    </div>
  );
};
