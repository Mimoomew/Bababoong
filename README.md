# Bababoong บะบะบุ๋ง: เว็บไซต์ร้าน

- `index.html`: หน้าร้านสำหรับลูกค้า แสดงสายพันธุ์ สี อายุ ราคา จำนวนที่เหลือ และรูป อัปเดตสดทันทีเมื่อแอดมินแก้ข้อมูล
- `admin.html`: หลังร้าน มีสต๊อก ออเดอร์ ค่าส่ง EMS สรุปยอดขายและการเพาะ เข้าได้เฉพาะ Gmail ของแอดมิน

ถ้ายังไม่ได้ตั้งค่า Firebase เว็บจะเปิดใน **โหมดทดลอง** โดยข้อมูลจะเก็บอยู่ในเบราว์เซอร์เครื่องที่เปิดเท่านั้น

## ตั้งค่า Firebase (ฟรี ประมาณ 10 นาที)

1. เข้า https://console.firebase.google.com แล้วกด **Create a project** ตั้งชื่อ เช่น `bababoong` (ปิด Google Analytics ได้)
2. ไปที่เมนู **Build → Firestore Database** กด **Create database** เลือก location `asia-southeast1 (Singapore)` แล้วเลือก **production mode**
3. ไปที่ **Build → Authentication** กด **Get started** แล้วเปิด provider **Google**
4. ที่ Authentication → **Settings → Authorized domains** กด Add domain ใส่ `mimoomew.github.io`
5. กดรูปเฟือง ⚙ → **Project settings** → เลื่อนลงไปที่ **Your apps** กดไอคอน `</>` (Web) ตั้งชื่อแอปแล้วกด Register จะได้ค่า `firebaseConfig` มา
6. ส่งค่า `firebaseConfig` กับ Gmail ที่จะใช้เป็นแอดมินให้ Claude (ค่านี้ไม่ใช่รหัสลับ วางในเว็บได้) หรือแก้เองใน `js/config.js`
7. Firestore → **Rules**: คัดลอกเนื้อหาไฟล์ `firestore.rules` ไปวาง เปลี่ยน `YOUR-EMAIL@gmail.com` เป็น Gmail แอดมิน แล้วกด **Publish**

## เปิดเว็บด้วย GitHub Pages

GitHub Pages ฟรีใช้ได้กับ repo แบบ public เท่านั้น ในโค้ดไม่มีรหัสลับ ส่วนข้อมูลลูกค้าและออเดอร์อยู่ใน Firebase ซึ่งมีกฎล็อกไว้ให้แอดมินเท่านั้น

1. repo → **Settings → General → Danger Zone → Change visibility → Public**
2. **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save
3. รอ 1 ถึง 2 นาที เว็บจะอยู่ที่ `https://mimoomew.github.io/bababoong/` และหลังร้านอยู่ที่ `https://mimoomew.github.io/bababoong/admin.html`

## ข้อมูลในฐานข้อมูล

| คอลเลกชัน | ใครอ่านได้ | เก็บอะไร |
|---|---|---|
| `shop` | ทุกคน | ข้อมูลล็อตที่โชว์หน้าร้าน (ไม่มีตู้ ไม่มียอดขาย) |
| `photos` | ทุกคน | รูปปลา ย่อขนาดเหลือ 800px (สูงสุด 4 รูปต่อล็อต) |
| `site` | ทุกคน | เรื่องราวร้าน วิธีสั่งซื้อ ลิงก์ติดต่อ |
| `stock`, `orders`, `config` | แอดมินเท่านั้น | สต๊อกจริง ออเดอร์ (ชื่อ ที่อยู่ลูกค้า) ตาราง EMS กล่องโฟม |

หน้าร้านอัปเดตเองทุกครั้งที่บันทึกล็อตหรือออเดอร์ ถ้าตัวเลขหน้าร้านดูไม่ตรง ให้กด **ตั้งค่า → ซิงก์หน้าร้านใหม่ทั้งหมด**

ค่าส่ง EMS เริ่มต้นใช้ตารางในประเทศปี 2568 บวกค่าน้ำมัน 3 บาทต่อชิ้น (ตั้งแต่ 16 เม.ย. 2569) แก้ได้ในหน้าตั้งค่า ส่วนราคากล่องโฟม 25/35/45 บาทเป็นแค่ตัวอย่าง ควรแก้เป็นราคาจริง
