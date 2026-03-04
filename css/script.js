<think>
The user is asking how to write the code in Visual Studio Code. They want to know which file to put where. Let me explain how to set up the files in VS Code properly.
</think>ne computer par ek naya folder banayein aur usme ye sab files banayein:

```
BS-Progress-Hub/
├── index.html
├── login.html
├── departments.html
├── cs-department.html
├── english-department.html
├── zoology-department.html
├── attendance.html
├── dashboard.html
├── outline.html
├── script.js
└── style.css
```

### Step 2: Har File Me Code Paste Karein

#### **script.js** (Ye file bilkul seedha banayein, koi HTML nahi - ye pure ka pure JavaScript ka code hai):

```javascript
// ==================== MOBILE MENU TOGGLE ====================
function toggleMenu() {
    const nav = document.querySelector('.main-nav');
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '70px';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = '#c0392b';
        nav.style.padding = '10px';
    }
}

// ==================== LOGIN FUNCTION ====================
function handleLogin(event) {
    event.preventDefault();
    
    const department = document.getElementById('department').value;
    const studentName = document.getElementById('studentName').value;
    const rollNumber = document.getElementById('rollNumber').value;
    const password = document.getElementById('password').value;
    
    if(department && studentName && rollNumber && password) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('department', department);
        localStorage.setItem('studentName', studentName);
        localStorage.setItem('rollNumber', rollNumber);
        
        alert('Login Successful! Welcome ' + studentName);
        window.location.href = 'dashboard.html';
    } else {
        alert('Please fill all fields!');
    }
}

// ==================== LOGOUT FUNCTION ====================
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('department');
    localStorage.removeItem('studentName');
    localStorage.removeItem('rollNumber');
    
    alert('Logged out successfully!');
    window.location.href = 'login.html';
}

// ==================== CHECK LOGIN STATUS ====================
function checkLogin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname;
    const protectedPages = ['dashboard.html'];
    
    if (protectedPages.some(page => currentPage.includes(page))) {
        if (!isLoggedIn) {
            window.location.href = 'login.html';
            return false;
        }
    }
    return true;
}

// ==================== LOAD DASHBOARD DATA ====================
function loadDashboardData() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'login.html';
        return;
    }
    
    const department = localStorage.getItem('department');
    const studentName = localStorage.getItem('studentName');
    const rollNumber = localStorage.getItem('rollNumber');
    
    const nameDisplay = document.getElementById('displayStudentName');
    const rollDisplay = document.getElementById('displayRollNumber');
    const deptDisplay = document.getElementById('displayDepartment');
    
    if (nameDisplay) nameDisplay.textContent = studentName;
    if (rollDisplay) rollDisplay.textContent = rollNumber;
    if (deptDisplay) deptDisplay.textContent = getDepartmentName(department);
    
    loadSemester1Data(department);
    loadSemester2Data(department);
    loadSemester3Data(department);
    loadSemester4Data(department);
    loadSemester5Data(department);
    loadSemester6Data(department);
    loadSemester7Data(department);
    loadSemester8Data(department);
    loadNotifications();
}

function getDepartmentName(dept) {
    const names = {
        'CS': 'BS Computer Science',
        'English': 'BS English',
        'Zoology': 'BS Zoology'
    };
    return names[dept] || 'Unknown Department';
}

// ==================== SEMESTER 1 DATA ====================
function loadSemester1Data(department) {
    const table = document.getElementById('sem1Table');
    if (!table) return;
    
    let data = [];
    
    if (department === 'CS') {
        data = [
            { subject: 'Programming Fundamentals', classes: 30, present: 28, absent: 2, marks: 85, grade: 'A' },
            { subject: 'Mathematics-I', classes: 30, present: 27, absent: 3, marks: 78, grade: 'B+' },
            { subject: 'English-I', classes: 30, present: 29, absent: 1, marks: 88, grade: 'A' },
            { subject: 'Physics-I', classes: 30, present: 26, absent: 4, marks: 82, grade: 'A-' }
        ];
    } else if (department === 'English') {
        data = [
            { subject: 'English Literature-I', classes: 30, present: 28, absent: 2, marks: 90, grade: 'A+' },
            { subject: 'English Grammar', classes: 30, present: 27, absent: 3, marks: 85, grade: 'A' },
            { subject: 'Communication Skills-I', classes: 30, present: 29, absent: 1, marks: 88, grade: 'A' },
            { subject: 'Pakistani Culture', classes: 30, present: 26, absent: 4, marks: 80, grade: 'A-' }
        ];
    } else if (department === 'Zoology') {
        data = [
            { subject: 'Biology-I', classes: 30, present: 28, absent: 2, marks: 87, grade: 'A' },
            { subject: 'Chemistry-I', classes: 30, present: 27, absent: 3, marks: 82, grade: 'A-' },
            { subject: 'Zoology Basics', classes: 30, present: 29, absent: 1, marks: 89, grade: 'A+' },
            { subject: 'Cell Biology', classes: 30, present: 26, absent: 4, marks: 84, grade: 'A' }
        ];
    }
    
    let html = '';
    data.forEach(item => {
        const percentage = Math.round((item.present / item.classes) * 100);
        let rowClass = percentage >= 85 ? 'good' : percentage >= 75 ? 'average' : 'low';
        
        html += '<tr class="' + rowClass + '">';
        html += '<td>' + item.subject + '</td>';
        html += '<td>' + item.classes + '</td>';
        html += '<td>' + item.present + '</td>';
        html += '<td>' + item.absent + '</td>';
        html += '<td><span class="percentage-badge ' + rowClass + '">' + percentage + '%</span></td>';
        html += '<td>' + item.marks + '</td>';
        html += '<td><span class="grade-badge">' + item.grade + '</span></td>';
        html += '</tr>';
    });
    
    table.innerHTML = html;
}

// ==================== SEMESTER 2 DATA ====================
function loadSemester2Data(department) {
    const table = document.getElementById('sem2Table');
    if (!table) return;
    
    let data = [];
    
    if (department === 'CS') {
        data = [
            { subject: 'Object Oriented Programming', classes: 30, present: 27, absent: 3, marks: 82, grade: 'A-' },
            { subject: 'Mathematics-II', classes: 30, present: 26, absent: 4, marks: 75, grade: 'B+' },
            { subject: 'English-II', classes: 30, present: 28, absent: 2, marks: 86, grade: 'A' },
            { subject: 'Physics-II', classes: 30, present: 25, absent: 5, marks: 79, grade: 'B+' }
        ];
    } else if (department === 'English') {
        data = [
            { subject: 'English Literature-II', classes: 30, present: 28, absent: 2, marks: 92, grade: 'A+' },
            { subject: 'Academic Writing', classes: 30, present: 27, absent: 3, marks: 88, grade: 'A' },
            { subject: 'Communication Skills-II', classes: 30, present: 29, absent: 1, marks: 90, grade: 'A+' },
            { subject: 'World History', classes: 30, present: 26, absent: 4, marks: 82, grade: 'A-' }
        ];
    } else if (department === 'Zoology') {
        data = [
            { subject: 'Biology-II', classes: 30, present: 27, absent: 3, marks: 85, grade: 'A' },
            { subject: 'Chemistry-II', classes: 30, present: 26, absent: 4, marks: 80, grade: 'A-' },
            { subject: 'Animal Diversity', classes: 30, present: 28, absent: 2, marks: 88, grade: 'A' },
            { subject: 'Biochemistry', classes: 30, present: 25, absent: 5, marks: 77, grade: 'B+' }
        ];
    }
    
    let html = '';
    data.forEach(item => {
        const percentage = Math.round((item.present / item.classes) * 100);
        let rowClass = percentage >= 85 ? 'good' : percentage >= 75 ? 'average' : 'low';
        
        html += '<tr class="' + rowClass + '">';
        html += '<td>' + item.subject + '</td>';
        html += '<td>' + item.classes + '</td>';
        html += '<td>' + item.present + '</td>';
        html += '<td>' + item.absent + '</td>';
        html += '<td><span class="percentage-badge ' + rowClass + '">' + percentage + '%</span></td>';
        html += '<td>' + item.marks + '</td>';
        html += '<td><span class="grade-badge">' + item.grade + '</span></td>';
        html += '</tr>';
    });
    
    table.innerHTML = html;
}

// ==================== SEMESTER 3-8 DATA (Abbreviated for space) ====================
function loadSemester3Data(department) {
    const table = document.getElementById('sem3Table');
    if (!table) return;
    
    let data = department === 'CS' ? [
        { subject: 'Data Structures', classes: 30, present: 28, absent: 2, marks: 90, grade: 'A+' },
        { subject: 'Database Systems', classes: 30, present: 27, absent: 3, marks: 85, grade: 'A' },
        { subject: 'Discrete Mathematics', classes: 30, present: 29, absent: 1, marks: 88, grade: 'A' },
        { subject: 'Digital Logic', classes: 30, present: 26, absent: 4, marks: 80, grade: 'A-' },
        { subject: 'Statistics', classes: 30, present: 28, absent: 2, marks: 86, grade: 'A' }
    ] : department === 'English' ? [
        { subject: 'Linguistics-I', classes: 30, present: 28, absent: 2, marks: 92, grade: 'A+' },
        { subject: 'British Literature', classes: 30, present: 27, absent: 3, marks: 89, grade: 'A+' },
        { subject: 'Creative Writing-I', classes: 30, present: 29, absent: 1, marks: 94, grade: 'A+' },
        { subject: 'Introduction to Psychology', classes: 30, present: 26, absent: 4, marks: 82, grade: 'A-' }
    ] : [
        { subject: 'Genetics', classes: 30, present: 28, absent: 2, marks: 91, grade: 'A+' },
        { subject: 'Biochemistry', classes: 30, present: 27, absent: 3, marks: 86, grade: 'A' },
        { subject: 'Animal Diversity', classes: 30, present: 29, absent: 1, marks: 90, grade: 'A+' },
        { subject: 'Physiology', classes: 30, present: 26, absent: 4, marks: 83, grade: 'A' },
        { subject: 'Ecology', classes: 30, present: 28, absent: 2, marks: 87, grade: 'A' }
    ];
    
    let html = '';
    data.forEach(item => {
        const percentage = Math.round((item.present / item.classes) * 100);
        let rowClass = percentage >= 85 ? 'good' : percentage >= 75 ? 'average' : 'low';
        html += '<tr class="' + rowClass + '"><td>' + item.subject + '</td><td>' + item.classes + '</td><td>' + item.present + '</td><td>' + item.absent + '</td><td><span class="percentage-badge ' + rowClass + '">' + percentage + '%</span></td><td>' + item.marks + '</td><td><span class="grade-badge">' + item.grade + '</span></td></tr>';
    });
    table.innerHTML = html;
}

function loadSemester4Data(department) {
    const table = document.getElementById('sem4Table');
    if (!table) return;
    let data = department === 'CS' ? [
        { subject: 'Algorithms', classes: 30, present: 26, absent: 4, marks: 78, grade: 'B+' },
        { subject: 'Operating Systems', classes: 30, present: 25, absent: 5, marks: 75, grade: 'B+' },
        { subject: 'Computer Architecture', classes: 30, present: 27, absent: 3, marks: 82, grade: 'A-' },
        { subject: 'Statistics-II', classes: 30, present: 24, absent: 6, marks: 72, grade: 'B' },
        { subject: 'English-III', classes: 30, present: 28, absent: 2, marks: 85, grade: 'A' }
    ] : department === 'English' ? [
        { subject: 'Linguistics-II', classes: 30, present: 26, absent: 4, marks: 80, grade: 'A-' },
        { subject: 'American Literature', classes: 30, present: 25, absent: 5, marks: 78, grade: 'B+' },
        { subject: 'Creative Writing-II', classes: 30, present: 27, absent: 3, marks: 88, grade: 'A' },
        { subject: 'Sociology', classes: 30, present: 24, absent: 6, marks: 75, grade: 'B+' }
    ] : [
        { subject: 'Molecular Biology', classes: 30, present: 26, absent: 4, marks: 79, grade: 'B+' },
        { subject: 'Physiology-II', classes: 30, present: 25, absent: 5, marks: 76, grade: 'B+' },
        { subject: 'Evolution', classes: 30, present: 27, absent: 3, marks: 82, grade: 'A-' },
        { subject: 'Ecology-II', classes: 30, present: 24, absent: 6, marks: 74, grade: 'B' }
    ];
    
    let html = '';
    data.forEach(item => {
        const percentage = Math.round((item.present / item.classes) * 100);
        let rowClass = percentage >= 85 ? 'good' : percentage >= 75 ? 'average' : 'low';
        html += '<tr class="' + rowClass + '"><td>' + item.subject + '</td><td>' + item.classes + '</td><td>' + item.present + '</td><td>' + item.absent + '</td><td><span class="percentage-badge ' + rowClass + '">' + percentage + '%</span></td><td>' + item.marks + '</td><td><span class="grade-badge">' + item.grade + '</span></td></tr>';
    });
    table.innerHTML = html;
}

function loadSemester5Data(department) {
    const table = document.getElementById('sem5Table');
    if (!table) return;
    let data = department === 'CS' ? [
        { subject: 'Web Development', classes: 30, present: 27, absent: 3, marks: 88, grade: 'A' },
        { subject: 'Computer Networks', classes: 30, present: 26, absent: 4, marks: 82, grade: 'A-' },
        { subject: 'Software Engineering', classes: 30, present: 28, absent: 2, marks: 86, grade: 'A' },
        { subject: 'Data Science', classes: 30, present: 25, absent: 5, marks: 79, grade: 'B+' },
        { subject: 'Mathematics-III', classes: 30, present: 27, absent: 3, marks: 83, grade: 'A' }
    ] : department === 'English' ? [
        { subject: 'World Literature', classes: 30, present: 27, absent: 3, marks: 89, grade: 'A+' },
        { subject: 'Literary Criticism', classes: 30, present: 28, absent: 2, marks: 87