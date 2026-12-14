import React from 'react';

interface FlyerStampProps {
  text: string;
  variant?: 'oval' | 'rect' | 'hex';
  bgColor?: string;
  textColor?: string;
  rotation?: number;
  className?: string;
}

export const FlyerStamp: React.FC<FlyerStampProps> = ({
  text,
  variant = 'rect',
  bgColor = '#FFE500',
  textColor = '#111111',
  rotation = -4,
  className = '',
}) => {
  if (variant === 'hex') {
    return (
      <div
        className={`relative inline-flex items-center justify-center px-5 py-2 font-pixel text-[15px] font-bold tracking-wider uppercase select-none ${className}`}
        style={{
          transform: `rotate(${rotation}deg)`,
          filter: 'drop-shadow(6px 6px 0 #111111)',
        }}
      >
        <div
          className="absolute inset-0 bg-[#111111]"
          style={{
            clipPath:
              'polygon(12% 0%, 88% 0%, 100% 50%, 88% 100%, 12% 100%, 0% 50%)',
          }}
        />
        <div
          className="absolute inset-[3px]"
          style={{
            backgroundColor: bgColor,
            clipPath:
              'polygon(12% 0%, 88% 0%, 100% 50%, 88% 100%, 12% 100%, 0% 50%)',
          }}
        />
        <span className="relative z-10 whitespace-nowrap" style={{ color: textColor }}>
          {text}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] font-pixel text-[15px] font-bold tracking-wider uppercase px-4 py-1.5 select-none whitespace-nowrap ${
        variant === 'oval' ? 'rounded-full' : 'rounded-none'
      } ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {text}
    </div>
  );
};
