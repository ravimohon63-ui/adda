import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSET_MANIFEST, AssetSlotDef, CORE_ASSET_SLOTS } from '../assets/manifest';
import {
  clearAllUploadedBlobs,
  loadAllUploadedBlobs,
  saveUploadedBlob,
} from '../utils/storage';

export interface ResolvedAsset {
  src: string | null;
  source: 'uploaded' | 'disk' | 'missing';
}

export type AssetMap = Record<string, ResolvedAsset>;

function probeImageUrl(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.onload = () => {
        resolve(img.naturalWidth > 0);
      };
      img.onerror = () => resolve(false);
      img.src = url;
    } catch {
      resolve(false);
    }
  });
}

export function useAssets() {
  const [assets, setAssets] = useState<AssetMap>(() => {
    const initial: AssetMap = {};
    for (const slot of ASSET_MANIFEST) {
      initial[slot.id] = { src: null, source: 'missing' };
    }
    return initial;
  });

  const objectUrlsRef = useRef<Record<string, string>>({});

  const refreshAssets = useCallback(async () => {
    const uploadedBlobs = await loadAllUploadedBlobs();
    const nextMap: AssetMap = {};

    // Revoke previous object URLs cleanly after creating new ones
    const prevUrls = { ...objectUrlsRef.current };
    const newUrls: Record<string, string> = {};

    await Promise.all(
      ASSET_MANIFEST.map(async (slot: AssetSlotDef) => {
        const blob = uploadedBlobs[slot.id];
        if (blob) {
          const objUrl = URL.createObjectURL(blob);
          newUrls[slot.id] = objUrl;
          nextMap[slot.id] = { src: objUrl, source: 'uploaded' };
          return;
        }

        const diskOk = await probeImageUrl(slot.expectedPath);
        if (diskOk) {
          nextMap[slot.id] = { src: slot.expectedPath, source: 'disk' };
        } else {
          nextMap[slot.id] = { src: null, source: 'missing' };
        }
      })
    );

    objectUrlsRef.current = newUrls;
    Object.values(prevUrls).forEach((u) => {
      try {
        URL.revokeObjectURL(u);
      } catch {
        // ignore
      }
    });

    setAssets(nextMap);
  }, []);

  useEffect(() => {
    refreshAssets();
    return () => {
      Object.values(objectUrlsRef.current).forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {
          // ignore
        }
      });
    };
  }, [refreshAssets]);

  const uploadAsset = useCallback(
    async (slotId: string, file: File) => {
      await saveUploadedBlob(slotId, file);
      const objUrl = URL.createObjectURL(file);
      const oldUrl = objectUrlsRef.current[slotId];
      if (oldUrl) {
        try {
          URL.revokeObjectURL(oldUrl);
        } catch {
          // ignore
        }
      }
      objectUrlsRef.current[slotId] = objUrl;
      setAssets((prev) => ({
        ...prev,
        [slotId]: { src: objUrl, source: 'uploaded' },
      }));
    },
    []
  );

  const clearAssets = useCallback(async () => {
    await clearAllUploadedBlobs();
    await refreshAssets();
  }, [refreshAssets]);

  const resolveSlotWithFallback = useCallback(
    (primaryId: string, fallbackId?: string): { resolved: ResolvedAsset; usedSlotId: string } => {
      const primary = assets[primaryId];
      if (primary && primary.src) {
        return { resolved: primary, usedSlotId: primaryId };
      }
      if (fallbackId && assets[fallbackId]) {
        return { resolved: assets[fallbackId], usedSlotId: fallbackId };
      }
      return { resolved: { src: null, source: 'missing' }, usedSlotId: primaryId };
    },
    [assets]
  );

  const coreFilledCount = CORE_ASSET_SLOTS.filter(
    (s) => assets[s.id]?.source !== 'missing'
  ).length;

  return {
    assets,
    uploadAsset,
    clearAssets,
    refreshAssets,
    resolveSlotWithFallback,
    coreFilledCount,
    coreTotalCount: CORE_ASSET_SLOTS.length,
  };
}
