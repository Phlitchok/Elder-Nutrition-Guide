// รอให้หน้าเว็บโหลดเสร็จก่อน
document.addEventListener('DOMContentLoaded', () => {

    const listContainer = document.getElementById('list-container');
    const clearButton = document.getElementById('clear-list-btn');
    const SHOPPING_LIST_KEY = 'shoppingListData'; // กุญแจต้องชื่อเดียวกับไฟล์ที่แล้ว

    // --- ฟังก์ชัน: ดึงข้อมูลจาก localStorage มาสร้าง Checklist ---
    function renderList() {
        // 1. ดึงข้อมูล
        const currentList = JSON.parse(localStorage.getItem(SHOPPING_LIST_KEY)) || [];

        // 2. เคลียร์ของเก่า
        listContainer.innerHTML = '';

        // 3. ถ้าไม่มีของ
        if (currentList.length === 0) {
            listContainer.innerHTML = '<p style="text-align: center; color: #777;">รายการจ่ายตลาดว่างเปล่า 🛒</p>';
            return;
        }

        // 4. ถ้ามีของ
        const ul = document.createElement('ul');
        currentList.forEach((item, index) => {
            const li = document.createElement('li');
            
            // ถ้าติ๊กแล้ว ให้เพิ่ม class 'checked'
            if (item.checked) {
                li.classList.add('checked');
            }

            // สร้าง HTML (Checkbox + ข้อความ)
            li.innerHTML = `
                <input type="checkbox" data-index="${index}" ${item.checked ? 'checked' : ''}>
                <label>${item.text}</label>
            `;
            
            ul.appendChild(li);
        });
        
        listContainer.appendChild(ul);
    }

    // --- ฟังก์ชัน: เมื่อมีการติ๊ก Checkbox ---
    function toggleItem(index) {
        // 1. ดึงข้อมูล
        const currentList = JSON.parse(localStorage.getItem(SHOPPING_LIST_KEY)) || [];
        
        // 2. สลับค่า checked (true/false)
        if (currentList[index]) {
            currentList[index].checked = !currentList[index].checked;
        }

        // 3. บันทึกทับ
        localStorage.setItem(SHOPPING_LIST_KEY, JSON.stringify(currentList));

        // 4. วาดใหม่
        renderList();
    }

    // --- ฟังก์ชัน: ล้างรายการทั้งหมด ---
    clearButton.addEventListener('click', () => {
        if (confirm('คุณต้องการล้างรายการจ่ายตลาดทั้งหมดจริงๆ หรือ?')) {
            localStorage.removeItem(SHOPPING_LIST_KEY);
            renderList(); // วาดใหม่ (จะขึ้นว่า "รายการว่างเปล่า")
        }
    });

    // --- การเชื่อมต่อ Event ---
    // เราใช้ Event Delegation (ดีกว่าการวนลูป)
    // คือดักฟังที่ container ถ้าสิ่งที่คลิกคือ checkbox ค่อยทำงาน
    listContainer.addEventListener('click', (event) => {
        if (event.target.type === 'checkbox') {
            const index = event.target.dataset.index;
            toggleItem(index);
        }
    });

    // --- เริ่มทำงาน! ---
    // (เมื่อหน้าเว็บโหลด ให้วาด Checklist ทันที)
    renderList();

});