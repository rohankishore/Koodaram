const GITHUB_USER = 'Koodaram-Inc';
const REPO = 'koodaram-data';
export const API_BASE = `https://api.github.com/repos/${GITHUB_USER}/${REPO}/contents/hostels`;
export const RAW_BASE = `https://raw.githubusercontent.com/${GITHUB_USER}/${REPO}/main/hostels`;

const CACHE_KEY = 'koodaram_hostels_cache_v1';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

let memoryCache = null;
let memoryCacheTime = 0;
let pendingFetch = null;

function readSessionCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.data)) return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      sessionStorage.removeItem(CACHE_KEY);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeSessionCache(data) {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // Ignore quota or privacy mode errors
  }
}

export function getHostelImageUrl(folderName, imageName = '1.jpg') {
  return `${RAW_BASE}/${folderName}/${imageName}`;
}

export async function fetchAllHostels({ force = false } = {}) {
  const now = Date.now();
  if (!force && memoryCache && now - memoryCacheTime < CACHE_TTL_MS) {
    return memoryCache;
  }

  if (!force) {
    const cached = readSessionCache();
    if (cached) {
      memoryCache = cached;
      memoryCacheTime = now;
      return cached;
    }
  }

  if (pendingFetch && !force) {
    return pendingFetch;
  }

  pendingFetch = (async () => {
    try {
      const res = await fetch(API_BASE);
      if (!res.ok) {
        throw new Error(`Failed to fetch hostels (${res.status})`);
      }
      const folders = await res.json();
      if (!Array.isArray(folders)) {
        return [];
      }

      const hostelPromises = folders
        .filter((f) => f && f.name)
        .map((folder) => {
          const jsonURL = `${RAW_BASE}/${folder.name}/data.json`;
          return fetch(jsonURL)
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
              if (!data) return null;
              data.id = folder.name;
              data.folderName = folder.name;
              data._hasDeclaredImages =
                Array.isArray(data.images) && data.images.length > 0;
              return data;
            })
            .catch(() => null);
        });

      const hostelsData = (await Promise.all(hostelPromises)).filter(Boolean);

      hostelsData.sort((a, b) => {
        if (a._hasDeclaredImages && !b._hasDeclaredImages) return -1;
        if (!a._hasDeclaredImages && b._hasDeclaredImages) return 1;
        return 0;
      });

      memoryCache = hostelsData;
      memoryCacheTime = Date.now();
      writeSessionCache(hostelsData);
      return hostelsData;
    } finally {
      pendingFetch = null;
    }
  })();

  return pendingFetch;
}

export async function fetchHostelById(id) {
  if (!id) throw new Error('Hostel ID is required');

  // Check memory or session cache first
  const cachedList =
    memoryCache || readSessionCache();
  if (cachedList) {
    const found = cachedList.find(
      (h) => h.folderName === id || h.id === id
    );
    if (found) return found;
  }

  const res = await fetch(`${RAW_BASE}/${id}/data.json`);
  if (!res.ok) {
    throw new Error('Hostel not found');
  }
  const data = await res.json();
  data.id = id;
  data.folderName = id;
  return data;
}

export function isIffkHostel(hostel) {
  if (!hostel) return false;
  const college = (hostel.college || '').trim().toLowerCase();
  const folder = (hostel.folderName || '').trim().toLowerCase();
  return (
    college === 'iffk' ||
    college.includes('iffk') ||
    college.includes('international film festival') ||
    folder.endsWith('iffk')
  );
}
