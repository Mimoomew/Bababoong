// ===== ตั้งค่าเว็บไซต์ Bababoong =====
// 1) วางค่า firebaseConfig ที่ได้จาก Firebase Console (Project settings > Your apps > Web app)
// 2) ใส่อีเมล Gmail ที่ใช้ล็อกอินเป็นแอดมิน (ต้องตรงกับใน firestore.rules ด้วย)
// ถ้ายังไม่ได้ใส่ firebaseConfig เว็บจะทำงานในโหมดทดลอง (เก็บข้อมูลในเบราว์เซอร์เครื่องนี้เท่านั้น)

export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

export const adminEmails = [
  // "your-email@gmail.com"
];

// ข้อมูลร้านที่โชว์ในหน้าลูกค้า (เว้นว่างได้)
export const shop = {
  name: "Bababoong",
  thaiName: "บะบะบุ๋ง",
  tagline: "ปลาบอลลูนและปลาหางนกยูง เลี้ยงและเพาะเองที่บ้าน",
  facebook: "",   // เช่น https://www.facebook.com/bababoong
  line: ""        // เช่น https://line.me/ti/p/xxxx
};
