# Mole Slayer

เกมตีตุ่น พร้อม Ranking ร่วมที่เก็บบน Netlify (Netlify Functions + Netlify Blobs)

## โครงสร้าง
- `public/` หน้าเกม (index.html, face.png)
- `netlify/functions/scores.mjs` API ของ Ranking ที่ `/api/scores`
- `netlify.toml` ตั้งค่าให้ Netlify รู้ว่าหน้าเว็บกับ function อยู่ที่ไหน

## วิธีอัปขึ้น Netlify

> **สำคัญ:** การลากไฟล์ไปวางใน Netlify Drop จะอัปขึ้นได้แค่หน้าเกม แต่ Ranking จะใช้ไม่ได้ เพราะ Netlify Drop ไม่รัน Functions ให้ ต้องใช้วิธี A หรือ B ด้านล่าง

### วิธี A: ผ่าน GitHub (แนะนำ)
1. แตก zip แล้วอัปโฟลเดอร์นี้ขึ้น GitHub repo ใหม่
2. ใน Netlify กด **Add new site → Import an existing project** แล้วเลือก repo นั้น
3. ไม่ต้องแก้ค่าอะไร (netlify.toml ตั้งค่าไว้ให้แล้ว) กด **Deploy**

### วิธี B: ผ่าน Netlify CLI (ต้องมี Node.js)
```
npm install
npx netlify-cli login
npx netlify-cli deploy --prod
```
ตอนรันครั้งแรก CLI จะถามว่าจะสร้างเว็บใหม่หรือเชื่อมกับเว็บเดิม

## ข้อจำกัด
- ไม่มีระบบล็อกอิน แต่ละเบราว์เซอร์จะได้ player id ของตัวเอง (เก็บใน localStorage) ถ้าล้างข้อมูลเบราว์เซอร์จะได้แถวใหม่
- คะแนนส่งมาจากฝั่งผู้เล่น คนที่รู้วิธีก็โกงคะแนนได้ เหมาะกับเล่นสนุกในกลุ่มเพื่อน
- ล้าง Ranking ได้จากหน้า Netlify ของเว็บ → **Blobs** → store `mole-slayer`
