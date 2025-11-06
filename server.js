const express = require('express');
const fs = require('fs');
const cors = require('cors'); // เราอาจจะไม่ต้องการ cors แล้ว แต่ใส่ไว้ก็ไม่เสียหาย
const app = express();
const PORT = process.env.PORT || 3000;

// --- Middlewares ---
app.use(cors()); // อนุญาตการเชื่อมต่อ (เผื่อไว้)

// *** นี่คือส่วนสำคัญ ***
// บอก Express ให้เสิร์ฟไฟล์ทั้งหมดในโฟลเดอร์ 'public'
// ทำให้ http://localhost:3000/index.html ทำงานได้
app.use(express.static('public'));

// --- อ่านฐานข้อมูล ---
let recipes = [];
try {
    // อ่านไฟล์ recipes.json
    const data = fs.readFileSync('recipes.json', 'utf8');
    recipes = JSON.parse(data);
    console.log('อ่านไฟล์ recipes.json สำเร็จ');
} catch (err) {
    console.error("!!! ไม่สามารถอ่านไฟล์ recipes.json:", err);
    console.error("!!! กรุณาตรวจสอบว่าไฟล์ recipes.json อยู่ที่เดียวกับ server.js");
}

// ------ สร้าง API Endpoints ------

// 1. API สำหรับ "ขอสูตรอาหารทั้งหมด"
// (เช่น recipes-dynamic.js จะเรียกใช้ /api/recipes)
app.get('/api/recipes', (req, res) => {
    res.json(recipes);
});

// 2. API สำหรับ "ขอสูตรอาหาร 1 ชิ้น"
// (เช่น recipe-detail-dynamic.js จะเรียกใช้ /api/recipes/1)
app.get('/api/recipes/:id', (req, res) => {
    const idToFind = parseInt(req.params.id); 
    const recipe = recipes.find(r => r.id === idToFind);

    if (recipe) {
        res.json(recipe); 
    } else {
        res.status(404).json({ message: 'ไม่พบสูตรอาหารนี้' });
    }
});

// ------ สั่งให้เซิร์ฟเวอร์เริ่มทำงาน ------
app.listen(PORT, () => {
    console.log(`✅ เซิร์ฟเวอร์กำลังทำงานที่ http://localhost:${PORT}`);
    console.log('คุณสามารถเปิดเว็บได้ที่ http://localhost:3000/index.html');
});