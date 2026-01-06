// ==================== ตัวแปรหลัก ====================
let tasks = []; // เก็บข้อมูล tasks ทั้งหมด

// ==================== DOM Elements ====================
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const completedCount = document.getElementById('completedCount');

// ==================== ฟังก์ชันจัดการ localStorage ====================

// โหลดข้อมูลจาก localStorage
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}

// บันทึกข้อมูลลง localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ==================== ฟังก์ชันจัดการ Tasks ====================

// เพิ่ม task ใหม่
function addTask() {
    const taskText = taskInput.value.trim();

    // ตรวจสอบว่ากรอกข้อมูลหรือไม่
    if (taskText === '') {
        alert('กรุณากรอกงานที่ต้องทำ');
        return;
    }

    // สร้าง task object
    const task = {
        id: Date.now(), // ใช้ timestamp เป็น ID
        text: taskText,
        completed: false
    };

    // เพิ่มเข้า array
    tasks.push(task);

    // บันทึกและแสดงผล
    saveTasks();
    renderTasks();

    // ล้าง input
    taskInput.value = '';
}

// ลบ task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// สลับสถานะ completed
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
}

// ==================== ฟังก์ชันแสดงผล ====================

// แสดงรายการ tasks ทั้งหมด
function renderTasks() {
    // ล้าง list เดิม
    taskList.innerHTML = '';

    // ถ้าไม่มี task แสดงข้อความว่าง
    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-state">ยังไม่มีงานในรายการ</li>';
        updateStats();
        return;
    }

    // วนสร้าง task items
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        if (task.completed) {
            li.classList.add('completed');
        }

        // สร้าง checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(task.id));

        // สร้างข้อความ task
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;

        // สร้างปุ่มลบ
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'ลบ';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        // ประกอบ elements
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    // อัปเดตสถิติ
    updateStats();
}

// อัปเดตสถิติการทำงาน
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    taskCount.textContent = `ทั้งหมด: ${total}`;
    completedCount.textContent = `เสร็จแล้ว: ${completed}`;
}

// ==================== Event Listeners ====================

// กดปุ่มเพิ่ม
addBtn.addEventListener('click', addTask);

// กด Enter ใน input
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// ==================== เริ่มต้นแอป ====================
loadTasks();
renderTasks();
