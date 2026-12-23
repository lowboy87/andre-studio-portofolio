import { useEffect, useState } from 'react';

const DB_NAME = 'andre_studio_media_db';
const STORE_NAME = 'videos';
const DB_VERSION = 1;

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveVideoBlob(key, blob) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(blob, key);
    tx.oncomplete = () => resolve(key);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getVideoBlob(key) {
  if (!key) return null;
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(key);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export function useResolvedVideoUrl(videoSrc, videoIdbKey) {
  const [resolvedUrl, setResolvedUrl] = useState(videoSrc || '');

  useEffect(() => {
    let active = true;
    let createdBlobUrl = '';

    if (videoIdbKey) {
      getVideoBlob(videoIdbKey)
        .then((blob) => {
          if (!active) return;
          if (blob) {
            createdBlobUrl = URL.createObjectURL(blob);
            setResolvedUrl(createdBlobUrl);
          } else {
            setResolvedUrl(videoSrc || '');
          }
        })
        .catch(() => {
          if (active) setResolvedUrl(videoSrc || '');
        });
    } else {
      setResolvedUrl(videoSrc || '');
    }

    return () => {
      active = false;
      if (createdBlobUrl) URL.revokeObjectURL(createdBlobUrl);
    };
  }, [videoSrc, videoIdbKey]);

  return resolvedUrl;
}
