// รอให้หน้าเว็บโหลดเสร็จก่อน
document.addEventListener('DOMContentLoaded', () => {
    // 1. ดึง ID ของสูตรอาหารจาก URL
    const recipeId = getRecipeIdFromUrl();

    if (recipeId) {
        // 2. ถ้ามี ID, ก็ไปดึงข้อมูลสูตรนั้น
        fetchRecipeDetails(recipeId);
    } else {
        // 3. ถ้าไม่มี ID ใน URL (เช่น ผู้ใช้เข้าหน้านี้ตรงๆ)
        displayError('ไม่พบ ID ของสูตรอาหาร');
    }
});

// ฟังก์ชัน: ดึง ID จาก URL (เช่น ...?id=2)
function getRecipeIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id'); // จะได้ "1", "2", "3" หรือ null
}

// ฟังก์ชัน: ดึงข้อมูลสูตรอาหาร 1 ชิ้นจาก API
async function fetchRecipeDetails(id) {
    try {
       const response = await fetch(`/api/recipes/${id}`);
        
        if (!response.ok) {
            throw new Error('ไม่พบสูตรอาหารนี้ (404)');
        }

        const recipe = await response.json();
        
        // 4. เมื่อได้ข้อมูลมาแล้ว ก็แสดงผล
        displayRecipe(recipe);

    } catch (error) {
        console.error('เกิดข้อผิดพลาด:', error);
        displayError(error.message);
    }
}

// ในไฟล์ public/recipe-detail-dynamic.js

// ฟังก์ชัน: แสดงผลข้อมูลสูตรอาหารลงบนหน้าเว็บ
function displayRecipe(recipe) {
    const container = document.getElementById('recipe-data');
    
    document.title = `รายละเอียดสูตร - ${recipe.name}`;

    let ingredientsHtml = '';
    recipe.ingredients.forEach(item => {
        ingredientsHtml += `<li>${item}</li>`;
    });

    let instructionsHtml = '';
    recipe.instructions.forEach(step => {
        instructionsHtml += `<li>${step}</li>`;
    });

    // --- VVVVVV แก้ไขจุดที่ 1 VVVVVV ---
    // (เพิ่มปุ่ม "add-to-list-btn" ใต้ <h2>วัตถุดิบ</h2>)
    const recipeHtml = `
        <h1>${recipe.name}</h1>
        <img class="recipe-image" src="${recipe.image_url}" alt="${recipe.name}">

        <div class="recipe-content">
            <div class="recipe-section">
                <h2>ทำไมเมนูนี้ถึงดีต่อผู้สูงอายุ?</h2>
                <p>${recipe.why_good}</p>
            </div>

            <div class="recipe-section ingredients">
                <h2>วัตถุดิบ</h2>
                
                <button id="add-to-list-btn">
                    🛒 เพิ่มวัตถุดิบนี้ในรายการจ่ายตลาด
                </button>
                
                <ul>
                    ${ingredientsHtml}
                </ul>
            </div>

            <div class="recipe-section instructions">
                <h2>วิธีทำ</h2>
                <ol>
                    ${instructionsHtml}
                </ol>
            </div>
        </div>
    `;
    // --- ^^^^^^ จบจุดที่ 1 ^^^^^^ ---

    container.innerHTML = recipeHtml;

    // --- VVVVVV แก้ไขจุดที่ 2 VVVVVV ---
    // (เพิ่ม Event Listener ให้ปุ่มที่เราเพิ่งสร้าง)
    
    // ค้นหาปุ่มที่เราเพิ่งยัดลงไป
    const addBtn = document.getElementById('add-to-list-btn');
    
    // เมื่อปุ่มถูกคลิก
    addBtn.addEventListener('click', () => {
        addIngredientsToList(recipe.ingredients);
    });
    // --- ^^^^^^ จบจุดที่ 2 ^^^^^^ ---
}

// *** VVVVVV เพิ่มฟังก์ชันใหม่นี้ VVVVVV ***
// (เพิ่มฟังก์ชันนี้ต่อท้ายไฟล์ recipe-detail-dynamic.js ได้เลย)
const SHOPPING_LIST_KEY = 'shoppingListData'; // ชื่อกุญแจสำหรับ localStorage

function addIngredientsToList(ingredients) {
    // 1. ดึงรายการของเก่า (ถ้ามี)
    let currentList = JSON.parse(localStorage.getItem(SHOPPING_LIST_KEY)) || [];

    let itemsAddedCount = 0;

    // 2. วนลูปเช็คของใหม่ (วัตถุดิบจากสูตร)
    ingredients.forEach(itemText => {
        // เช็คว่าของชิ้นนี้ (เช่น "ไข่ไก่ 2 ฟอง") มีในลิสต์แล้วหรือยัง
        const isDuplicate = currentList.some(item => item.text === itemText);

        if (!isDuplicate) {
            // ถ้ายังไม่มี ให้เพิ่มเข้าไป
            currentList.push({ text: itemText, checked: false });
            itemsAddedCount++;
        }
    });

    // 3. บันทึกทับของเก่า
    localStorage.setItem(SHOPPING_LIST_KEY, JSON.stringify(currentList));

    // 4. แจ้งเตือนผู้ใช้
    if (itemsAddedCount > 0) {
        alert(`เพิ่มวัตถุดิบ ${itemsAddedCount} รายการในตะกร้าจ่ายตลาดเรียบร้อย!`);
    } else {
        alert(`วัตถุดิบจากสูตรนี้มีในตะกร้าอยู่แล้ว`);
    }

    // เปลี่ยนข้อความปุ่มให้ดูเหมือนว่ากดไปแล้ว
    const addBtn = document.getElementById('add-to-list-btn');
    addBtn.textContent = '✅ เพิ่มเรียบร้อย';
    addBtn.disabled = true;
    addBtn.style.backgroundColor = '#28a745'; // สีเขียว
}
// --- ^^^^^^ จบฟังก์ชันใหม่ ^^^^^^ ---


// (ฟังก์ชัน displayError ไม่ต้องแก้)
function displayError(message) {
    // ... (โค้ดเดิม) ...
}

// ฟังก์ชัน: แสดงผล Error
function displayError(message) {
    const container = document.getElementById('recipe-data');
    container.innerHTML = `<h1 style="color: red;">เกิดข้อผิดพลาด: ${message}</h1>
                           <p>กรุณากลับไปที่หน้าหลักและลองอีกครั้ง</p>`;
}