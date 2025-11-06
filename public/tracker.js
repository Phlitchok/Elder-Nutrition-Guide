// รอให้หน้าเว็บโหลดเสร็จก่อน
document.addEventListener('DOMContentLoaded', () => {

    const glassContainer = document.querySelector('.glass-container');
    const counterElement = document.getElementById('counter');
    const resetButton = document.getElementById('reset-button');
    const totalGlasses = 8; // จำนวนแก้วทั้งหมด

    // --- ส่วนที่ 1: ตรวจสอบ "วันนี้" และดึงข้อมูลเก่าจาก localStorage ---
    
    // สร้าง key สำหรับ localStorage โดยใช้ "วันที่ของวันนี้"
    // เช่น "trackerData_2025-11-03"
    const today = new Date().toISOString().split('T')[0]; 
    const storageKey = `trackerData_${today}`;

    // ฟังก์ชัน: ดึงข้อมูลที่บันทึกไว้ (ถ้ามี)
    function getSavedData() {
        const data = localStorage.getItem(storageKey);
        // ถ้ามีข้อมูลของ "วันนี้" ให้ใช้ข้อมูลนั้น
        // ถ้าไม่มี (เช่น เป็น null หรือเป็นข้อมูลของเมื่อวาน) ให้เริ่มนับ 0 ใหม่
        return data ? JSON.parse(data) : [];
    }

    let filledGlasses = getSavedData(); // [0, 2, 4] (ตัวอย่าง: แก้วที่ 0, 2, 4 ถูกดื่ม)

    // --- ส่วนที่ 2: ฟังก์ชันสร้างแก้วน้ำ ---
    function renderGlasses() {
        // เคลียร์แก้วเก่า (ถ้ามี)
        glassContainer.innerHTML = '';
        
        // อัปเดตตัวเลขสรุป
        counterElement.textContent = filledGlasses.length;

        // วนลูปสร้างแก้ว 8 ใบ
        for (let i = 0; i < totalGlasses; i++) {
            const glass = document.createElement('div');
            glass.classList.add('glass');
            glass.dataset.index = i; // เก็บ index ของแก้ว (0-7)
            glass.textContent = i + 1; // แสดงเลข 1-8

            // ถ้าแก้วใบนี้ "เคยถูกดื่ม" (มีใน array 'filledGlasses')
            if (filledGlasses.includes(i)) {
                glass.classList.add('filled');
            }

            // เพิ่ม Event Listener ให้แก้วแต่ละใบ
            glass.addEventListener('click', () => toggleGlass(i));
            
            // เพิ่มแก้วลงใน container
            glassContainer.appendChild(glass);
        }
    }

    // --- ส่วนที่ 3: ฟังก์ชันการทำงาน (คลิก, บันทึก, รีเซ็ต) ---

    // ฟังก์ชัน: เมื่อคลิกแก้ว
    function toggleGlass(index) {
        // ตรวจสอบว่าแก้วนี้ถูกดื่มไปหรือยัง
        const glassIndexInArray = filledGlasses.indexOf(index);

        if (glassIndexInArray > -1) {
            // ถ้าดื่มแล้ว (มีใน array) -> ให้เอามันออก (ยกเลิก)
            filledGlasses.splice(glassIndexInArray, 1);
        } else {
            // ถ้ายังไม่ดื่ม -> ให้เพิ่มเข้าไป
            filledGlasses.push(index);
        }

        // บันทึกข้อมูลใหม่ลง localStorage
        saveData();
        // วาดแก้วใหม่ทั้งหมด
        renderGlasses();
    }

    // ฟังก์ชัน: บันทึกข้อมูลลง localStorage
    function saveData() {
        localStorage.setItem(storageKey, JSON.stringify(filledGlasses));
    }

    // ฟังก์ชัน: รีเซ็ต
    resetButton.addEventListener('click', () => {
        if (confirm('คุณต้องการเริ่มนับการดื่มน้ำใหม่ทั้งหมดใช่หรือไม่?')) {
            filledGlasses = []; // ล้าง array
            saveData(); // บันทึก array ที่ว่างเปล่า
            renderGlasses(); // วาดแก้วใหม่
        }
    });

    // --- ส่วนที่ 4: เริ่มทำงาน! ---
    // (เมื่อหน้าเว็บโหลด ให้วาดแก้วตามข้อมูลที่บันทึกไว้)
    renderGlasses();

});