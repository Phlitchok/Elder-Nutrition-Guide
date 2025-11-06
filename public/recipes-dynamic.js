// ในไฟล์ recipes-dynamic.js

let allRecipes = [];

document.addEventListener('DOMContentLoaded', () => {
    // 1. ดึงข้อมูลก่อน แล้วค่อยเช็ค URL
    fetchRecipesAndDisplay();

    // 2. ตั้งค่าปุ่มฟิลเตอร์ (เหมือนเดิม)
    setupFilters();
});

// ในไฟล์ recipes-dynamic.js (ส่วนของ fetchRecipesAndDisplay)

async function fetchRecipesAndDisplay() {
    const listElement = document.getElementById('recipe-list');
    try {
        const response = await fetch('/api/recipes'); // แก้เป็น /api/recipes แล้วหรือยัง?
        
        if (!response.ok) {
            throw new Error('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้');
        }

        allRecipes = await response.json(); 
        
        // *** ลบบรรทัดนี้ออก *** (หรือคอมเมนต์ไป)
        // displayRecipes(allRecipes); // <--- ลบบรรทัดนี้ออกไปเลย

        // *** เมื่อได้ข้อมูลแล้ว ค่อยเช็ค URL ***
        checkUrlForFilter(); // <--- ปล่อยให้ฟังก์ชันนี้จัดการการแสดงผลครั้งแรก

    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error);
        listElement.innerHTML = '<p style="color: red;">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>';
    }
}

// ฟังก์ชัน: แสดงผล (เหมือนเดิมเป๊ะ)
function displayRecipes(recipes) {
    const listElement = document.getElementById('recipe-list');
    
    listElement.innerHTML = ''; // เคลียร์ข้อมูลเก่า

    if (recipes.length === 0) {
        listElement.innerHTML = '<p>ไม่พบสูตรอาหารที่ตรงเงื่อนไข</p>';
        return;
    }

    recipes.forEach(recipe => {
        let tagsHtml = '';
        recipe.tags.forEach(tag => {
            tagsHtml += `<span>${tag}</span>`;
        });

        const cardHtml = `
            <div class="recipe-card">
                <img src="${recipe.image_url}" alt="${recipe.name}">
                <h3>${recipe.name}</h3>
                <p>${recipe.description}</p>
                <div class="tags">
                    ${tagsHtml}
                </div>
                <a href="recipe-detail.html?id=${recipe.id}" class="view-btn">
                    ดูสูตรอาหาร
                </a>
            </div>
        `;
        listElement.innerHTML += cardHtml;
    });
}

// ฟังก์ชัน: ตั้งค่าปุ่มฟิลเตอร์ (เหมือนเดิมเป๊ะ)
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            
            if (filterValue === 'all') {
                displayRecipes(allRecipes);
            } else {
                const filtered = allRecipes.filter(recipe => 
                    recipe.tags.includes(filterValue)
                );
                displayRecipes(filtered);
            }
        });
    });
}

// 5. *** นี่คือฟังก์ชันที่เพิ่มเข้ามาใหม่ ***
function checkUrlForFilter() {
    // ดึงค่า 'focus' จาก URL (เช่น ...?focus=low-sodium)
    const params = new URLSearchParams(window.location.search);
    const focusFilter = params.get('focus');

    // ตรวจสอบว่ามี filter และมีข้อมูลสูตรอาหารพร้อม
    if (focusFilter && focusFilter !== 'all' && allRecipes.length > 0) {
        
        // 1. กรองข้อมูล
        const filtered = allRecipes.filter(recipe => 
            recipe.tags.includes(focusFilter)
        );
        displayRecipes(filtered); // แสดงผลลัพธ์ที่กรองแล้ว

        // 2. อัปเดตปุ่มให้ 'active'
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === focusFilter) {
                btn.classList.add('active');
            }
        });

    } else {
        // ถ้าไม่มี filter แนะนำมา
        displayRecipes(allRecipes);
        // ทำให้ปุ่ม 'all' active
        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (allBtn) {
            allBtn.classList.add('active');
        }
    }
}