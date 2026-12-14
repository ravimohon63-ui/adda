import { LanguageMode, ProgressMap } from '../game/types';

const PROGRESS_KEY = 'adda_progress_v1';
const MUTE_KEY = 'adda_muted_v1';
const LANG_KEY = 'adda_lang_v1';

const memoryStorage = new Map<string, string>();
const memoryBlobStore = new Map<string, Blob>();

export function safeGetStorage(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
  } catch {
    // Fallback to memory map
  }
  return memoryStorage.get(key) ?? null;
}

export function safeSetStorage(key: string, value: string): void {
  memoryStorage.set(key, value);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Sandboxed iframe fallback already saved in memoryStorage
  }
}

export function loadProgress(): ProgressMap {
  const raw = safeGetStorage(PROGRESS_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as ProgressMap;
    }
  } catch {
    // ignore corrupt JSON
  }
  return {};
}

export function saveLevelWin(
  levelId: number,
  score: number,
  remainingTea: number
): ProgressMap {
  const current = loadProgress();
  const prev = current[levelId];
  const updated: ProgressMap = {
    ...current,
    [levelId]: {
      completed: true,
      bestScore: Math.max(prev?.bestScore ?? 0, score),
      bestRemainingTea: Math.max(prev?.bestRemainingTea ?? 0, remainingTea),
    },
  };
  try {
    safeSetStorage(PROGRESS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function loadMuted(): boolean {
  return safeGetStorage(MUTE_KEY) === 'true';
}

export function saveMuted(muted: boolean): void {
  safeSetStorage(MUTE_KEY, muted ? 'true' : 'false');
}

export function loadLanguage(): LanguageMode {
  const val = safeGetStorage(LANG_KEY);
  if (val === 'bn' || val === 'en' || val === 'both') return val;
  return 'both';
}

export function saveLanguage(lang: LanguageMode): void {
  safeSetStorage(LANG_KEY, lang);
}

// IndexedDB for uploaded asset blobs with try/catch + memory fallback
const DB_NAME = 'adda_assets_db_v1';
const STORE_NAME = 'asset_blobs';

function openAssetsDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    try {
      if (typeof window === 'undefined' || !window.indexedDB) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error ?? new Error('IDB open error'));
    } catch (err) {
      reject(err);
    }
  });
}

export async function saveUploadedBlob(slotId: string, blob: Blob): Promise<void> {
  memoryBlobStore.set(slotId, blob);
  try {
    const db = await openAssetsDb();
    await new Promise<void>((resolve, reject) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(blob, slotId);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      } catch (err) {
        reject(err);
      }
    });
    db.close();
  } catch {
    // Memory fallback already holds blob
  }
}

export async function loadAllUploadedBlobs(): Promise<Record<string, Blob>> {
  const result: Record<string, Blob> = {};
  memoryBlobStore.forEach((blob, key) => {
    result[key] = blob;
  });

  try {
    const db = await openAssetsDb();
    const entries = await new Promise<Array<[string, Blob]>>((resolve, reject) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const keysReq = store.getAllKeys();
        const valsReq = store.getAll();
        tx.oncomplete = () => {
          const keys = keysReq.result as string[];
          const vals = valsReq.result as Blob[];
          const pairs: Array<[string, Blob]> = [];
          for (let i = 0; i < keys.length; i++) {
            if (vals[i] instanceof Blob) {
              pairs.push([String(keys[i]), vals[i]]);
            }
          }
          resolve(pairs);
        };
        tx.onerror = () => reject(tx.error);
      } catch (err) {
        reject(err);
      }
    });
    db.close();
    for (const [k, v] of entries) {
      result[k] = v;
      memoryBlobStore.set(k, v);
    }
  } catch {
    // Return memory fallback
  }

  return result;
}

export async function clearAllUploadedBlobs(): Promise<void> {
  memoryBlobStore.clear();
  try {
    const db = await openAssetsDb();
    await new Promise<void>((resolve, reject) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      } catch (err) {
        reject(err);
      }
    });
    db.close();
  } catch {
    // ignore
  }
}
