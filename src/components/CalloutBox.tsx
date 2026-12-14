import React from 'react';

interface CalloutBoxProps {
  title: string;
  value?: string;
  sublabel?: string;
  accentColor?: string;
  className?: string;
}

/**
 * Reference B style callout label box:
 * 3px border, 6px 6px 0 hard black shadow, sharp corners, max 3 colors, strict caption/body hierarchy.
 */
export const CalloutBox: React.FC<CalloutBoxProps> = ({
  title,
  value,
  sublabel,
  accentColor = '#E040C8',
  className = '',
}) => {
  return (
    <div
      className={`bg-white border-[3px] px-4 py-3 shadow-[6px_6px_0_#111111] rounded-none ${className}`}
      style={{ borderColor: accentColor }}
    >
      <div className="font-pixel text-[15px] font-bold text-[#111111] tracking-wider uppercase leading-tight">
        {title}
      </div>
      {value && (
        <div className="font-price text-[24px] text-[#E8212B] leading-tight mt-1 tabular-nums">
          {value}
        </div>
      )}
      {sublabel && (
        <div className="font-bangla font-semibold text-[20px] text-[#111111] leading-snug mt-1">
          {sublabel}
        </div>
      )}
    </div>
  );
};
