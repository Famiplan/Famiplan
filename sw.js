const CACHE_NAME = 'famiplan-cache-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];
// Konfigurasi Supabase (ganti dengan Project URL & Anon/Publishable Key milikmu)
const SUPABASE_URL = 'https://fqkgwjizfuiaxftpahgy.supabase.co
const SUPABASE_ANON_KEY = 'sb_publishable_TF_iFGlIuz0Ud6J6hjEIgQ_LBFFpnvk';
const FAMILY_ID = 'keluarga-utama'; // Bisa diganti ID keluarga masing-masing

const supabaseClient =
  SUPABASE_URL.startsWith('https://') &&
  !SUPABASE_URL.includes('') &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_ANON_KEY.includes('sb_publishable_TF_iFGlIuz0Ud6J6hjEIgQ_LBFFpnvk')
    ? window.supabase.createClient(https://fqkgwjizfuiaxftpahgy.supabase.co, sb_publishable_TF_iFGlIuz0Ud6J6hjEIgQ_LBFFpnvk)
    : null;
async function loadFromCloud() {
  if (!supabaseClient) return;
  try {
    const { data, error } = await supabaseClient
      .from('famiplan_states')
      .select('payload')
      .eq('family_id', FAMILY_ID)
      .maybeSingle();

    if (error) {
      console.error('Supabase load error:', error.message);
      return;
    }

    if (data && data.payload) {
      state = { ...getDefaultData(), ...data.payload };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      initHeaderSelectors();
      renderAll();
      showToast('Tersinkron dari Supabase');
    }
  } catch (err) {
    console.error('Cloud sync failed:', err);
  }
}

async function syncToCloud() {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient
      .from('famiplan_states')
      .upsert(
        {
          family_id: FAMILY_ID,
          payload: state,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'family_id' }
      );

    if (error) {
      console.error('Supabase save error:', error.message);
    }
  } catch (err) {
    console.error('Cloud upsert failed:', err);
  }
}

function saveState(silent = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncToCloud();
  if (!silent) showToast('Perubahan tersimpan');
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
