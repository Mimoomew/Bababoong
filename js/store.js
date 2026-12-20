// ชั้นข้อมูล: ใช้ Firebase Firestore ถ้าตั้งค่าแล้ว ไม่งั้นใช้โหมดทดลองในเบราว์เซอร์
import { firebaseConfig, adminEmail } from './config.js';

const V = '10.12.2';
export const demo = !firebaseConfig.apiKey || new URLSearchParams(location.search).has('demo');

export async function openStore() {
  return demo ? demoStore() : firebaseStore();
}

async function firebaseStore() {
  const base = `https://www.gstatic.com/firebasejs/${V}/`;
  const [{ initializeApp }, fs, au] = await Promise.all([
    import(base + 'firebase-app.js'), import(base + 'firebase-firestore.js'), import(base + 'firebase-auth.js')
  ]);
  const app = initializeApp(firebaseConfig);
  const db = fs.getFirestore(app);
  const auth = au.getAuth(app);
  const toMap = q => { const o = {}; q.docs.forEach(d => o[d.id] = d.data()); return o; };
  return {
    demo: false,
    subscribe: (col, cb, err) => fs.onSnapshot(fs.collection(db, col), q => cb(toMap(q)), err),
    subscribeDoc: (col, id, cb, err) => fs.onSnapshot(fs.doc(db, col, id), s => cb(s.exists() ? s.data() : null), err),
    set: (col, id, data) => fs.setDoc(fs.doc(db, col, id), data),
    remove: (col, id) => fs.deleteDoc(fs.doc(db, col, id)),
    onUser: cb => au.onAuthStateChanged(auth, cb),
    signIn: password => au.signInWithEmailAndPassword(auth, adminEmail, password),
    signOut: () => au.signOut(auth),
    isAdmin: u => !!u && (u.email || '').toLowerCase() === adminEmail.toLowerCase()
  };
}

// โหมดทดลอง: เก็บใน localStorage และอัปเดตข้ามแท็บแบบเรียลไทม์
function demoStore() {
  const KEY = 'bababoong-demo';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  let data = read();
  const subs = new Set();
  const emit = () => subs.forEach(f => f());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} emit(); };
  addEventListener('storage', e => { if (e.key === KEY) { data = read(); emit(); } });
  const watch = f => { subs.add(f); setTimeout(f); return () => subs.delete(f); };
  let user = null; const userSubs = new Set();
  return {
    demo: true,
    subscribe: (col, cb) => watch(() => cb(structuredClone(data[col] || {}))),
    subscribeDoc: (col, id, cb) => watch(() => cb(data[col]?.[id] ? structuredClone(data[col][id]) : null)),
    set: async (col, id, v) => { (data[col] ||= {})[id] = structuredClone(v); save(); },
    remove: async (col, id) => { if (data[col]) delete data[col][id]; save(); },
    onUser: cb => { userSubs.add(cb); setTimeout(() => cb(user)); },
    signIn: async password => { if (!password) throw { code: 'กรุณาใส่รหัสผ่าน' }; user = { email: 'demo' }; userSubs.forEach(f => f(user)); },
    signOut: async () => { user = null; userSubs.forEach(f => f(user)); },
    isAdmin: u => !!u
  };
}

// ---------- ตัวช่วยที่ใช้ร่วมกัน ----------
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const num = v => { const n = parseFloat(v); return isFinite(n) ? n : 0; };
export const baht = n => '฿' + (Math.round(n * 100) / 100).toLocaleString('th-TH', { maximumFractionDigits: 2 });
export const pad = n => String(n).padStart(2, '0');
export const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
export const parseD = s => { const [y, m, d] = String(s || '').split('-').map(Number); return y ? new Date(y, m - 1, d || 1) : null; };
export const age = b => {
  const d = parseD(b); if (!d) return '';
  const days = Math.floor((new Date() - d) / 864e5); if (days < 0) return '';
  if (days < 14) return days + ' วัน';
  if (days < 60) return Math.floor(days / 7) + ' สัปดาห์';
  const m = Math.floor(days / 30.4); return m < 24 ? m + ' เดือน' : (m / 12).toFixed(1) + ' ปี';
};

// แปลงลิงก์วิดีโอ YouTube / TikTok เป็นลิงก์ฝัง (embed) ลิงก์อื่นจะเป็นปุ่มเปิดดู
export const videoEmbed = url => {
  let u; try { u = new URL(url); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const h = u.hostname.replace(/^(www\.|m\.)/, '');
  let m;
  if (h === 'youtu.be') m = u.pathname.slice(1);
  else if (h === 'youtube.com') m = u.searchParams.get('v') || (u.pathname.match(/^\/(shorts|embed|live)\/([\w-]+)/) || [])[2];
  if (m && /^[\w-]{6,20}$/.test(m)) return { kind: 'youtube', src: 'https://www.youtube-nocookie.com/embed/' + m, url };
  if (h === 'tiktok.com' && (m = (u.pathname.match(/\/video\/(\d+)/) || [])[1])) return { kind: 'tiktok', src: 'https://www.tiktok.com/embed/v2/' + m, url };
  return { kind: 'link', url };
};
