// Konfigurasi Supabase
const SUPABASE_URL = 'https://fqkgwjizfuiaxftpahgy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_TF_iFGlIuz0Ud6J6hjEIgQ_LBFFpnvk';
const FAMILY_ID = 'keluarga-utama';

const supabaseClient =
  SUPABASE_URL.startsWith('https://') &&
  !SUPABASE_URL.includes('YOUR-PROJECT-REF') &&
  Boolean(SUPABASE_ANON_KEY) &&
  !SUPABASE_ANON_KEY.includes('YOUR-ANON') &&
  window.supabase &&
  typeof window.supabase.createClient === 'function'
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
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
