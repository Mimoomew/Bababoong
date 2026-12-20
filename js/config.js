// ===== ตั้งค่าเว็บไซต์ Bababoong =====
// 1) วางค่า firebaseConfig ที่ได้จาก Firebase Console (Project settings > Your apps > Web app)
// 2) บัญชีแอดมิน: สร้างผู้ใช้ใน Firebase (Authentication > Users > Add user) ด้วยอีเมลด้านล่างนี้
//    และตั้งรหัสผ่านหลังร้านที่ต้องการ เวลาเข้าหลังร้านจะพิมพ์แค่รหัสผ่าน
// ถ้ายังไม่ได้ใส่ firebaseConfig เว็บจะทำงานในโหมดทดลอง (เก็บข้อมูลในเบราว์เซอร์เครื่องนี้เท่านั้น)

export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// อีเมลนี้ไม่ต้องมีอยู่จริง ใช้เป็นชื่อบัญชีภายในเท่านั้น (ต้องตรงกับใน firestore.rules)
export const adminEmail = "bababoong-admin@example.com";

// ข้อมูลร้านที่โชว์ในหน้าลูกค้า (เว้นว่างได้)
export const shop = {
  name: "Bababoong",
  thaiName: "บะบะบุ๋ง",
  tagline: "ปลาบอลลูนและปลาหางนกยูง เลี้ยงและเพาะเองที่บ้าน",
  facebook: "",   // เช่น https://www.facebook.com/bababoong
  line: ""        // เช่น https://line.me/ti/p/xxxx
};
