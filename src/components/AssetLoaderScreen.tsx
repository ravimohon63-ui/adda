import React, { useRef, useState } from 'react';
import { ASSET_MANIFEST, AssetSlotDef } from '../assets/manifest';
import { AssetMap } from '../hooks/useAssets';
import { soundEngine } from '../utils/sound';

interface AssetLoaderScreenProps {
  assets: AssetMap;
  coreFilledCount: number;
  coreTotalCount: number;
  onUpload: (slotId: string, file: File) => Promise<void>;
  onClearAll: () => Promise<void>;
  onBack: () => void;
}

export const AssetLoaderScreen: React.FC<AssetLoaderScreenProps> = ({
  assets,
  coreFilledCount,
  coreTotalCount,
  onUpload,
  onClearAll,
  onBack,
}) => {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const totalFilled = ASSET_MANIFEST.filter(
    (s) => assets[s.id]?.source !== 'missing'
  ).length;

  const handleFile = async (slot: AssetSlotDef, file: File | undefined) => {
    if (!file) return;
    if (!file.type.includes('png') && !file.type.includes('webp')) {
      setStatusMsg(`Rejected ${file.name}: please upload PNG or WebP.`);
      return;
    }
    soundEngine.unlock();
    soundEngine.playClack();
    await onUpload(slot.id, file);
    setStatusMsg(`Loaded ${file.name} into [${slot.id}]`);
  };

  const renderGroup = (title: string, slots: AssetSlotDef[]) => (
    <div className="mb-10">
      <div className="flex items-center gap-6 mb-6">
        <h2 className="font-comic text-[48px] text-[#FFE500] drop-shadow-[3px_3px_0_#111111] leading-none">
          {title}
        </h2>
        <span className="bg-white border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-4 py-1.5 font-pixel text-[15px] font-bold">
          {slots.filter((s) => assets[s.id]?.source !== 'missing').length}/
          {slots.length} FILLED
        </span>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {slots.map((slot) => {
          const entry = assets[slot.id] ?? { src: null, source: 'missing' };
          const isFilled = entry.source !== 'missing';
          const isDragging = draggingId === slot.id;

          return (
            <div
              key={slot.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDraggingId(slot.id);
              }}
              onDragLeave={() => setDraggingId(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDraggingId(null);
                handleFile(slot, e.dataTransfer.files?.[0]);
              }}
              className={`flyer-card p-5 flex flex-col justify-between transition-transform ${
                isDragging ? 'bg-[#FFE500] -translate-y-1' : 'bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-pixel text-[15px] font-bold bg-[#111111] text-[#FFE500] px-2.5 py-0.5 truncate">
                    {slot.id}
                  </span>
                  <span
                    className={`font-pixel text-[15px] font-bold px-2.5 py-0.5 border-[3px] border-[#111111] ${
                      isFilled
                        ? 'bg-[#FFE500] text-[#111111]'
                        : 'bg-[#E8212B] text-white'
                    }`}
                  >
                    {entry.source === 'uploaded'
                      ? 'LOCAL'
                      : entry.source === 'disk'
                        ? 'DISK'
                        : 'MISSING'}
                  </span>
                </div>

                {/* Thumbnail */}
                <div className="w-full h-36 border-[3px] border-[#111111] bg-[#F4F4F4] flex items-center justify-center overflow-hidden mb-4 relative">
                  {entry.src ? (
                    <img
                      src={entry.src}
                      alt={slot.label}
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center">
                      <div className="w-full py-1 missing-stripes border-y-[3px] border-[#111111] mb-2">
                        <span className="bg-[#FFE500] text-[#111111] font-pixel text-[15px] font-bold px-2 border-[3px] border-[#111111]">
                          ASSET MISSING
                        </span>
                      </div>
                      <span className="font-pixel text-[15px] text-[#111111]">
                        DROP PNG / WEBP
                      </span>
                    </div>
                  )}
                </div>

                <div className="font-bangla font-extrabold text-[24px] text-[#111111] leading-snug">
                  {slot.label}
                </div>
                <div className="font-pixel text-[15px] text-[#111111] mt-1 leading-snug line-clamp-2">
                  {slot.expectedPath}
                </div>
              </div>

              <div className="mt-4">
                <input
                  ref={(el) => {
                    fileInputRefs.current[slot.id] = el;
                  }}
                  type="file"
                  accept=".png,.webp,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    handleFile(slot, e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.playClack();
                    fileInputRefs.current[slot.id]?.click();
                  }}
                  className={`flyer-btn w-full py-2.5 font-pixel text-[15px] font-bold ${
                    isFilled
                      ? 'bg-[#FFE500] text-[#111111]'
                      : 'bg-white text-[#111111]'
                  }`}
                >
                  {isFilled ? 'REPLACE FILE' : 'UPLOAD PNG/WEBP'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col px-12 py-8 gap-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-6 shrink-0">
        <div className="flex items-center gap-6">
          <h1 className="font-comic text-[48px] comic-shadow leading-none">
            ASSET LOADER
          </h1>
          <div className="bg-[#FFE500] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] px-5 py-2 font-pixel text-[15px] font-bold tabular-nums">
            CORE: {coreFilledCount}/{coreTotalCount} · TOTAL: {totalFilled}/
            {ASSET_MANIFEST.length}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={async () => {
              soundEngine.unlock();
              soundEngine.playClack();
              await onClearAll();
              setStatusMsg('Cleared all uploaded assets.');
            }}
            className="flyer-btn bg-[#E8212B] text-white font-pixel text-[15px] font-bold px-6 py-3"
          >
            CLEAR ALL
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.unlock();
              soundEngine.playClack();
              onBack();
            }}
            className="flyer-btn bg-white text-[#111111] font-pixel text-[15px] font-bold px-6 py-3"
          >
            BACK [ESC / A]
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="bg-[#FFE500] border-[3px] border-[#111111] px-5 py-2 font-pixel text-[15px] font-bold shrink-0">
          {statusMsg}
        </div>
      )}

      {/* Scrollable Manifest Grid */}
      <div className="flex-1 overflow-y-auto pr-4">
        {renderGroup(
          '1. CHARACTERS',
          ASSET_MANIFEST.filter((s) => s.category === 'character')
        )}
        {renderGroup(
          '2. TEA STALL PROPS',
          ASSET_MANIFEST.filter((s) => s.category === 'prop')
        )}
        {renderGroup(
          '3. OPTIONAL MOOD VARIANTS',
          ASSET_MANIFEST.filter((s) => s.category === 'mood')
        )}
      </div>
    </div>
  );
};
