import React from 'react';
import { Phone } from 'lucide-react';

interface SegmentedNumberDisplayProps {
  phoneNumber: string;
  phoneRaw?: string;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export const SegmentedNumberDisplay: React.FC<SegmentedNumberDisplayProps> = ({
  phoneNumber,
  phoneRaw,
  size = 'md',
  showIcon = false,
  className = '',
}) => {
  // Parse sections: Country Code, Section 1 (5 digits), Section 2 (5 digits)
  // e.g. "+91-9150000642" -> "+91", "91500", "00642"
  const digits = phoneNumber.replace(/\D/g, '');
  let code = '+91';
  let sec1 = '91500';
  let sec2 = '00642';

  if (phoneNumber.startsWith('+')) {
    const parts = phoneNumber.split(/[-\s]+/);
    if (parts.length >= 3) {
      code = parts[0];
      sec1 = parts[1];
      sec2 = parts[2];
    } else if (digits.length >= 12) {
      code = '+' + digits.slice(0, 2);
      sec1 = digits.slice(2, 7);
      sec2 = digits.slice(7, 12);
    } else if (digits.length >= 10) {
      sec1 = digits.slice(0, 5);
      sec2 = digits.slice(5, 10);
    }
  } else if (digits.length === 10) {
    sec1 = digits.slice(0, 5);
    sec2 = digits.slice(5, 10);
  }

  const raw = phoneRaw || `+91${sec1}${sec2}`;

  const sizeClasses = {
    sm: {
      container: 'gap-1.5',
      code: 'px-2 py-0.5 text-xs',
      number: 'px-2.5 py-0.5 text-xs tracking-wider',
      icon: 'w-3 h-3',
    },
    md: {
      container: 'gap-2',
      code: 'px-2.5 py-1 text-xs sm:text-sm font-bold',
      number: 'px-3 py-1 text-sm sm:text-base font-bold tracking-wider',
      icon: 'w-3.5 h-3.5',
    },
    lg: {
      container: 'gap-2 sm:gap-2.5',
      code: 'px-3 py-1.5 sm:px-3.5 sm:py-2 text-sm sm:text-base font-extrabold',
      number: 'px-3.5 py-1.5 sm:px-4 sm:py-2 text-base sm:text-xl lg:text-2xl font-extrabold tracking-widest',
      icon: 'w-4 h-4',
    },
  }[size];

  return (
    <a
      href={`tel:${raw}`}
      className={`inline-flex items-center ${sizeClasses.container} group font-mono transition-transform active:scale-[0.98] ${className}`}
      title={`Call ${code} ${sec1} ${sec2}`}
    >
      {showIcon && (
        <span className="p-2 rounded-xl bg-[#E5A910]/15 text-[#E5A910] border border-[#E5A910]/30 mr-0.5">
          <Phone className={sizeClasses.icon} />
        </span>
      )}

      {/* Window 1: Country Code Window */}
      <span className={`btn-3d-dark ${sizeClasses.code} rounded-xl text-[#E5A910] font-mono border border-white/15 group-hover:border-[#E5A910]/50 transition-colors shadow-sm`}>
        {code}
      </span>

      {/* Window 2: First Section Window */}
      <span className={`btn-3d-dark ${sizeClasses.number} rounded-xl text-white font-mono border border-white/15 group-hover:border-[#E5A910]/50 group-hover:text-[#E5A910] transition-colors shadow-sm`}>
        {sec1}
      </span>

      {/* Divider */}
      <span className="text-white/30 text-xs font-bold -mx-0.5 select-none">·</span>

      {/* Window 3: Second Section Window */}
      <span className={`btn-3d-dark ${sizeClasses.number} rounded-xl text-white font-mono border border-white/15 group-hover:border-[#E5A910]/50 group-hover:text-[#E5A910] transition-colors shadow-sm`}>
        {sec2}
      </span>
    </a>
  );
};
