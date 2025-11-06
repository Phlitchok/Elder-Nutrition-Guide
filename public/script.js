// รอให้หน้าเว็บโหลดเสร็จก่อน
document.addEventListener('DOMContentLoaded', () => {
    // 1. เชื่อมปุ่มกับฟังก์ชัน
    const calculateBtn = document.getElementById('calculateBtn');
    calculateBtn.addEventListener('click', calculateBMI);
});

function calculateBMI() {
    // 2. ดึงค่าจาก input
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    
    // *** นี่คือส่วนที่ต่าง ***
    // เราต้องดึง div ที่จะใช้แสดงลิงก์แนะนำ
    const recommendDiv = document.getElementById('recommend-link');

    // 3. ตรวจสอบค่าว่าง
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        alert('กรุณากรอกน้ำหนักและส่วนสูงให้ถูกต้องครับ');
        recommendDiv.innerHTML = ''; // ล้างลิงก์เก่าทิ้ง (ถ้ามี)
        return;
    }

    // 4. คำนวณ BMI (เหมือนเดิม)
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);

    // 5. แสดงผล (เหมือนเดิม)
    const bmiValueElem = document.getElementById('bmiValue');
    const bmiCategoryElem = document.getElementById('bmiCategory');
    bmiValueElem.textContent = `ค่า BMI ของคุณคือ: ${bmi.toFixed(2)}`;
    
    // 6. ตีความค่า BMI (ใช้เกณฑ์ที่คุณส่งมา)
    let category = '';
    if (bmi < 18.5) {
        category = 'น้ำหนักน้อยเกินไป';
    } else if (bmi < 22.9) {
        category = 'น้ำหนักปกติ';
    } else if (bmi < 24.9) {
        category = 'น้ำหนักเกิน (ท้วม)';
    } else if (bmi < 29.9) {
        category = 'อ้วนระดับ 1';
    } else {
        category = 'อ้วนระดับ 2 (อันตราย)';
    }
    bmiCategoryElem.textContent = `เกณฑ์: ${category}`;

    // 7. *** นี่คือส่วนที่เพิ่มเข้ามา ***
    // สร้างลิงก์แนะนำตามเกณฑ์ BMI
    let filterKey = '';
    let linkText = '';

    // จับคู่เกณฑ์กับ filter
    if (category === 'น้ำหนักน้อยเกินไป') {
        filterKey = 'high-protein'; // ถ้าผอม แนะนำโปรตีนสูง
        linkText = 'ดูสูตรอาหาร "โปรตีนสูง" &rarr;';
    } else if (category === 'น้ำหนักเกิน (ท้วม)' || category === 'อ้วนระดับ 1' || category === 'อ้วนระดับ 2 (อันตราย)') {
        filterKey = 'low-sodium'; // ถ้าอ้วน แนะนำโซเดียมต่ำ
        linkText = 'ดูสูตรอาหาร "โซเดียมต่ำ" &rarr;';
    } else {
        // (น้ำหนักปกติ)
        filterKey = 'all'; // ไม่ต้องกรอง
        linkText = 'ดูสูตรอาหารสุขภาพดี (ทั้งหมด) &rarr;';
    }

    // 8. สร้าง HTML ของลิงก์ (เราส่งค่าผ่าน URL ที่ชื่อว่า 'focus')
    const linkHtml = `
        <a href="recipes.html?focus=${filterKey}" class="nav-link">
            ${linkText}
        </a>
    `;
    
    // 9. ยัดลิงก์ลงใน div ที่เตรียมไว้
    recommendDiv.innerHTML = linkHtml;
}