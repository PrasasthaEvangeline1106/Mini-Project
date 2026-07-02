// --- App State ---
let currentUser = null;
let currentTab = 'tasks'; // 'tasks', 'dashboard', 'calendar', 'profile'
let tasks = [];
let taskFilter = 'All';
let isRegisterMode = false;

// Calendar State
let calendarYear = new Date().getFullYear();
let calendarMonth = new Date().getMonth();
let calendarSelectedDate = getFormattedDate(new Date());

// Modal State
let selectedModalCategory = 'Personal';

// --- Localization Resources ---
const translations = {
    en: {
        welcomeBack: "Welcome Back",
        signInSubtitle: "Sign in to check off your day",
        registerSubtitle: "Join us and start organizing your tasks",
        signUp: "Sign Up",
        logIn: "Log In",
        noAccount: "Don't have an account?",
        haveAccount: "Already have an account?",
        all: "All",
        personal: "Personal",
        work: "Work",
        other: "Other",
        noTasks: "No tasks found",
        addTaskText: "Create a task using the + button",
        settings: "Settings",
        dashboard: "Dashboard",
        tasks: "Tasks",
        calendar: "Calendar",
        profile: "My Profile",
        overview: "Overview",
        pending: "Pending",
        completed: "Completed",
        selectTheme: "Select Theme",
        prefLanguage: "Preferred Language",
        aboutMe: "About Me (Bio)",
        changePassword: "Change Password",
        saveSettings: "Save Settings",
        joinedOn: "Joined On",
        totalCompletion: "Total Completion",
        logout: "Logout",
        createTask: "Create Task",
        taskTitle: "Task Title",
        dueDate: "Due Date",
        category: "Category",
        addNewTask: "Add New Task",
        noBio: "No bio added yet."
    },
    es: {
        welcomeBack: "Bienvenido",
        signInSubtitle: "Inicia sesión para organizar tu día",
        registerSubtitle: "Únete y comienza a organizar tus tareas",
        signUp: "Registrarse",
        logIn: "Iniciar Sesión",
        noAccount: "¿No tienes una cuenta?",
        haveAccount: "¿Ya tienes una cuenta?",
        all: "Todos",
        personal: "Personal",
        work: "Trabajo",
        other: "Otro",
        noTasks: "No se encontraron tareas",
        addTaskText: "Crea una tarea usando el botón +",
        settings: "Ajustes",
        dashboard: "Panel",
        tasks: "Tareas",
        calendar: "Calendario",
        profile: "Mi Perfil",
        overview: "Resumen",
        pending: "Pendientes",
        completed: "Completadas",
        selectTheme: "Elegir Tema",
        prefLanguage: "Idioma Preferido",
        aboutMe: "Sobre mí (Biografía)",
        changePassword: "Cambiar Contraseña",
        saveSettings: "Guardar Ajustes",
        joinedOn: "Miembro desde",
        totalCompletion: "Tareas Completadas",
        logout: "Cerrar Sesión",
        createTask: "Crear Tarea",
        taskTitle: "Título de la Tarea",
        dueDate: "Fecha de Vencimiento",
        category: "Categoría",
        addNewTask: "Agregar Nueva Tarea",
        noBio: "Sin biografía aún."
    },
    fr: {
        welcomeBack: "Bon Retour",
        signInSubtitle: "Connectez-vous pour organiser votre journée",
        registerSubtitle: "Rejoignez-nous et commencez à organiser vos tâches",
        signUp: "S'inscrire",
        logIn: "Se Connecter",
        noAccount: "Pas encore de compte?",
        haveAccount: "Déjà un compte?",
        all: "Tout",
        personal: "Personnel",
        work: "Travail",
        other: "Autre",
        noTasks: "Aucune tâche trouvée",
        addTaskText: "Créez une tâche avec le bouton +",
        settings: "Paramètres",
        dashboard: "Tableau de Bord",
        tasks: "Tâches",
        calendar: "Calendrier",
        profile: "Mon Profil",
        overview: "Aperçu",
        pending: "En attente",
        completed: "Terminées",
        selectTheme: "Choisir le Thème",
        prefLanguage: "Langue Préférée",
        aboutMe: "À propos de moi (Bio)",
        changePassword: "Changer le mot de passe",
        saveSettings: "Enregistrer",
        joinedOn: "Inscrit le",
        totalCompletion: "Tâches Complétées",
        logout: "Se Déconnecter",
        createTask: "Créer une Tâche",
        taskTitle: "Titre de la Tâche",
        dueDate: "Date d'Échéance",
        category: "Catégorie",
        addNewTask: "Ajouter une Tâche",
        noBio: "Aucune bio rédigée."
    },
    de: {
        welcomeBack: "Willkommen zurück",
        signInSubtitle: "Melden Sie sich an, um Ihren Tag zu planen",
        registerSubtitle: "Registrieren und Aufgaben organisieren",
        signUp: "Registrieren",
        logIn: "Anmelden",
        noAccount: "Noch kein Konto?",
        haveAccount: "Bereits ein Konto?",
        all: "Alle",
        personal: "Persönlich",
        work: "Arbeit",
        other: "Andere",
        noTasks: "Keine Aufgaben gefunden",
        addTaskText: "Aufgabe mit dem + Button erstellen",
        settings: "Einstellungen",
        dashboard: "Dashboard",
        tasks: "Aufgaben",
        calendar: "Kalender",
        profile: "Mein Profil",
        overview: "Übersicht",
        pending: "Ausstehend",
        completed: "Erledigt",
        selectTheme: "Thema wählen",
        prefLanguage: "Bevorzugte Sprache",
        aboutMe: "Über mich (Bio)",
        changePassword: "Passwort ändern",
        saveSettings: "Speichern",
        joinedOn: "Mitglied seit",
        totalCompletion: "Erledigte Aufgaben",
        logout: "Abmelden",
        createTask: "Aufgabe erstellen",
        taskTitle: "Aufgabentitel",
        dueDate: "Fälligkeitsdatum",
        category: "Kategorie",
        addNewTask: "Neue Aufgabe hinzufügen",
        noBio: "Noch keine Bio vorhanden."
    },
    hi: {
        welcomeBack: "आपका स्वागत है",
        signInSubtitle: "अपने दिन की योजना बनाने के लिए लॉग इन करें",
        registerSubtitle: "हमसे जुड़ें और अपने कार्यों को व्यवस्थित करें",
        signUp: "साइन अप करें",
        logIn: "लॉग इन करें",
        noAccount: "खाता नहीं है?",
        haveAccount: "पहले से खाता है?",
        all: "सभी",
        personal: "व्यक्तिगत",
        work: "कार्य",
        other: "अन्य",
        noTasks: "कोई कार्य नहीं मिला",
        addTaskText: "+ बटन का उपयोग करके एक कार्य बनाएं",
        settings: "सेटिंग्स",
        dashboard: "डैशबोर्ड",
        tasks: "कार्य सूची",
        calendar: "कैलेंडर",
        profile: "मेरी प्रोफ़ाइल",
        overview: "अवलोकन",
        pending: "लंबित",
        completed: "पूरा किया",
        selectTheme: "थीम चुनें",
        prefLanguage: "पसंदीदा भाषा",
        aboutMe: "मेरे बारे में (बायो)",
        changePassword: "पासवर्ड बदलें",
        saveSettings: "सेटिंग्स सुरक्षित करें",
        joinedOn: "जुड़ने की तिथि",
        totalCompletion: "पूर्ण कार्य",
        logout: "लॉग आउट",
        createTask: "कार्य जोड़ें",
        taskTitle: "कार्य का नाम",
        dueDate: "नियत तिथि",
        category: "श्रेणी",
        addNewTask: "नया कार्य जोड़ें",
        noBio: "कोई बायो नहीं जोड़ा गया।"
    }
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    checkUserSession();
});

// Helper: Format Date to YYYY-MM-DD
function getFormattedDate(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

// Check if user is logged in
async function checkUserSession() {
    try {
        const response = await fetch('/api/user');
        const data = await response.json();
        if (data.success) {
            currentUser = data.user;
            showAppShell();
        } else {
            showAuthScreen();
        }
    } catch (err) {
        showAuthScreen();
    }
}

// Show Login/Register Forms
function showAuthScreen() {
    document.getElementById('view-auth').style.display = 'flex';
    document.getElementById('view-app').style.display = 'none';
    applyTheme('cool-neutral');
    updateAuthViewUI();
}

// Show Main App Shell
function showAppShell() {
    document.getElementById('view-auth').style.display = 'none';
    document.getElementById('view-app').style.display = 'flex';
    
    // Apply User Theme
    applyTheme(currentUser.theme || 'cool-neutral');
    
    // Update Greeting
    const greetingEl = document.getElementById('user-greeting');
    if (greetingEl) {
        greetingEl.textContent = `Hi, ${currentUser.username}`;
    }
    
    // Refresh task records
    loadAppData();
}

// Apply selected theme variables
function applyTheme(themeName) {
    // Remove all theme classes first
    const themeClasses = [
        'theme-pink-fantasy',
        'theme-elegant-paradise',
        'theme-rock-metal',
        'theme-vintage-letter',
        'theme-sky-high',
        'theme-cherry-red',
        'theme-cool-neutral'
    ];
    document.body.classList.remove(...themeClasses);
    
    // Apply class to body
    document.body.classList.add(`theme-${themeName}`);
    
    // Update theme selectors active styling in Dashboard
    const buttons = document.querySelectorAll('.theme-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('data-theme') === themeName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Send selected theme to database
async function changeTheme(themeName) {
    applyTheme(themeName);
    if (!currentUser) return;
    
    currentUser.theme = themeName;
    try {
        await fetch('/api/user/theme', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ theme: themeName })
        });
    } catch (err) {
        console.error("Failed to persist theme choice", err);
    }
}

// Load tasks and compile metrics
async function loadAppData() {
    await fetchTasks();
    updateDashboardMetrics();
    localizeUI();
    
    if (currentTab === 'tasks') {
        renderTasksList();
    } else if (currentTab === 'calendar') {
        renderCalendar();
    } else if (currentTab === 'profile') {
        renderProfileTab();
    }
}

// Fetch user's tasks
async function fetchTasks() {
    try {
        const response = await fetch('/api/tasks');
        const data = await response.json();
        if (data.success) {
            tasks = data.tasks;
        }
    } catch (err) {
        console.error("Failed to load tasks", err);
    }
}

// --- Dynamic Tab Switching ---
function switchTab(tabName) {
    currentTab = tabName;
    
    // Hide all tabs
    document.getElementById('tab-tasks').style.display = 'none';
    document.getElementById('tab-dashboard').style.display = 'none';
    document.getElementById('tab-calendar').style.display = 'none';
    document.getElementById('tab-profile').style.display = 'none';
    
    // Deactivate nav items
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    
    // Show active tab
    const viewTitle = document.getElementById('app-view-title');
    const lang = currentUser ? currentUser.language || 'en' : 'en';
    const text = translations[lang];

    if (tabName === 'tasks') {
        document.getElementById('tab-tasks').style.display = 'flex';
        document.getElementById('nav-tasks').classList.add('active');
        viewTitle.textContent = text.tasks;
        renderTasksList();
    } else if (tabName === 'dashboard') {
        document.getElementById('tab-dashboard').style.display = 'flex';
        document.getElementById('nav-dashboard').classList.add('active');
        viewTitle.textContent = text.dashboard;
        updateDashboardMetrics();
        // Set forms
        document.getElementById('setting-lang').value = currentUser.language || 'en';
        document.getElementById('setting-bio').value = currentUser.bio || '';
    } else if (tabName === 'calendar') {
        document.getElementById('tab-calendar').style.display = 'flex';
        document.getElementById('nav-calendar').classList.add('active');
        viewTitle.textContent = text.calendar;
        renderCalendar();
    } else if (tabName === 'profile') {
        document.getElementById('tab-profile').style.display = 'flex';
        document.getElementById('nav-profile').classList.add('active');
        viewTitle.textContent = text.profile;
        renderProfileTab();
    }
}

// --- Auth Operations ---

function toggleAuthMode() {
    isRegisterMode = !isRegisterMode;
    updateAuthViewUI();
}

function updateAuthViewUI() {
    const errorEl = document.getElementById('auth-error');
    errorEl.style.display = 'none';
    
    const titleEl = document.getElementById('auth-title');
    const subtitleEl = document.getElementById('auth-subtitle');
    const usernameGroup = document.getElementById('group-username');
    const emailLabel = document.getElementById('label-email');
    const emailInput = document.getElementById('login-email');
    const btnSubmit = document.getElementById('btn-auth-submit');
    const toggleText = document.getElementById('auth-toggle-text');
    
    if (isRegisterMode) {
        titleEl.textContent = "Create Account";
        subtitleEl.textContent = "Join us and start organizing your tasks";
        usernameGroup.style.display = 'flex';
        document.getElementById('reg-username').required = true;
        emailLabel.textContent = "Email Address";
        emailInput.placeholder = "type your email";
        emailInput.type = "email";
        btnSubmit.querySelector('span').textContent = "Sign Up";
        btnSubmit.querySelector('i').textContent = "person_add";
        toggleText.innerHTML = `Already have an account? <span onclick="toggleAuthMode()">Log In</span>`;
    } else {
        titleEl.textContent = "Welcome Back";
        subtitleEl.textContent = "Sign in to check off your day";
        usernameGroup.style.display = 'none';
        document.getElementById('reg-username').required = false;
        emailLabel.textContent = "Email or Username";
        emailInput.placeholder = "type your email or username";
        emailInput.type = "text";
        btnSubmit.querySelector('span').textContent = "Log In";
        btnSubmit.querySelector('i').textContent = "login";
        toggleText.innerHTML = `Don't have an account? <span onclick="toggleAuthMode()">Sign Up</span>`;
    }
}

async function handleAuthSubmit(event) {
    event.preventDefault();
    const errorEl = document.getElementById('auth-error');
    errorEl.style.display = 'none';
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    if (isRegisterMode) {
        const username = document.getElementById('reg-username').value;
        try {
            const response = await fetch('/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await response.json();
            
            if (data.success) {
                // Success! Switch back to login view and alert user
                isRegisterMode = false;
                updateAuthViewUI();
                errorEl.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
                errorEl.style.color = '#10B981';
                errorEl.style.borderColor = 'rgba(16, 185, 129, 0.2)';
                errorEl.textContent = "Registered successfully! Please log in.";
                errorEl.style.display = 'block';
                // Clear password input
                document.getElementById('login-password').value = '';
            } else {
                errorEl.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                errorEl.style.color = '#EF4444';
                errorEl.style.borderColor = 'rgba(239, 68, 68, 0.2)';
                errorEl.textContent = data.message || "Registration failed.";
                errorEl.style.display = 'block';
            }
        } catch (err) {
            errorEl.textContent = "An error occurred. Please try again.";
            errorEl.style.display = 'block';
        }
    } else {
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username_or_email: email, password })
            });
            const data = await response.json();
            
            if (data.success) {
                currentUser = data.user;
                // Clear passwords
                document.getElementById('login-password').value = '';
                showAppShell();
            } else {
                errorEl.textContent = data.message || "Invalid credentials.";
                errorEl.style.display = 'block';
            }
        } catch (err) {
            errorEl.textContent = "An error occurred. Please try again.";
            errorEl.style.display = 'block';
        }
    }
}

async function handleLogout() {
    try {
        await fetch('/api/logout', { method: 'POST' });
        currentUser = null;
        tasks = [];
        showAuthScreen();
    } catch (err) {
        console.error("Logout failed", err);
    }
}

// --- Settings Operations ---
async function handleSettingsUpdate(event) {
    event.preventDefault();
    const language = document.getElementById('setting-lang').value;
    const bio = document.getElementById('setting-bio').value;
    const new_password = document.getElementById('setting-new-password').value || null;
    
    try {
        const response = await fetch('/api/user/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language, bio, new_password })
        });
        const data = await response.json();
        
        if (data.success) {
            currentUser.language = language;
            currentUser.bio = bio;
            document.getElementById('setting-new-password').value = '';
            alert("Settings saved successfully!");
            loadAppData();
        } else {
            alert(data.message || "Failed to update settings.");
        }
    } catch (err) {
        console.error("Settings update failed", err);
    }
}

// --- Tasks Filter & Render ---
function filterTasks(category) {
    taskFilter = category;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    renderTasksList();
}

function renderTasksList() {
    const listContainer = document.getElementById('tasks-list');
    listContainer.innerHTML = '';
    
    const filteredTasks = tasks.filter(task => {
        if (taskFilter === 'All') return true;
        return task.category === taskFilter;
    });
    
    const lang = currentUser ? currentUser.language || 'en' : 'en';
    const text = translations[lang];

    if (filteredTasks.length === 0) {
        listContainer.innerHTML = `
            <div class="no-tasks">
                <i class="material-symbols-outlined">assignment_turned_in</i>
                <p><strong>${text.noTasks}</strong></p>
                <p>${text.addTaskText}</p>
            </div>
        `;
        return;
    }
    
    filteredTasks.forEach(task => {
        const item = document.createElement('div');
        item.className = 'task-item';
        
        const isChecked = task.completed === 1;
        const formattedDate = new Date(task.date).toLocaleDateString(undefined, { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
        });
        
        item.innerHTML = `
            <div class="task-checkbox-wrapper">
                <div class="task-checkbox ${isChecked ? 'checked' : ''}" onclick="toggleTaskCompletion(${task.id}, ${isChecked})"></div>
                <div class="task-details">
                    <span class="task-title">${escapeHTML(task.title)}</span>
                    <div class="task-meta">
                        <span class="task-category-tag ${task.category.toLowerCase()}">${text[task.category.toLowerCase()] || task.category}</span>
                        <span>•</span>
                        <span style="display:flex; align-items:center; gap: 2px;">
                            <i class="material-symbols-outlined" style="font-size: 0.9rem;">calendar_month</i>
                            ${formattedDate}
                        </span>
                    </div>
                </div>
            </div>
            <button class="btn-delete-task" onclick="handleDeleteTask(${task.id})" title="Delete Task">
                <i class="material-symbols-outlined">delete</i>
            </button>
        `;
        
        listContainer.appendChild(item);
    });
}

async function toggleTaskCompletion(taskId, currentlyChecked) {
    try {
        const response = await fetch(`/api/tasks/${taskId}/complete`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: !currentlyChecked })
        });
        const data = await response.json();
        if (data.success) {
            // Toggle local tasks state
            const t = tasks.find(x => x.id === taskId);
            if (t) t.completed = currentlyChecked ? 0 : 1;
            loadAppData();
        }
    } catch (err) {
        console.error("Failed to check task", err);
    }
}

async function handleDeleteTask(taskId) {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
        const response = await fetch(`/api/tasks/${taskId}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        if (data.success) {
            tasks = tasks.filter(x => x.id !== taskId);
            loadAppData();
        }
    } catch (err) {
        console.error("Failed to delete task", err);
    }
}

// --- Add Task Modal Operations ---
function openAddTaskModal(defaultDate = null) {
    const modal = document.getElementById('modal-add-task');
    modal.style.display = 'flex';
    
    // Set default date to today or calendar selected date
    const dateInput = document.getElementById('task-date-input');
    dateInput.value = defaultDate || calendarSelectedDate || getFormattedDate(new Date());
    
    selectModalCategory('Personal');
}

function closeAddTaskModal() {
    document.getElementById('modal-add-task').style.display = 'none';
    document.getElementById('task-title-input').value = '';
}

function selectModalCategory(cat) {
    selectedModalCategory = cat;
    document.querySelectorAll('.category-option').forEach(opt => {
        if (opt.getAttribute('data-category') === cat) {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
}

async function handleAddTaskSubmit(event) {
    event.preventDefault();
    const title = document.getElementById('task-title-input').value.trim();
    const date = document.getElementById('task-date-input').value;
    
    if (!title || !date) return;
    
    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title,
                category: selectedModalCategory,
                date
            })
        });
        const data = await response.json();
        if (data.success) {
            closeAddTaskModal();
            loadAppData();
        } else {
            alert(data.message || "Failed to add task.");
        }
    } catch (err) {
        console.error("Add task failed", err);
    }
}

// --- Dashboard metrics ---
function updateDashboardMetrics() {
    const pendingCount = tasks.filter(x => x.completed === 0).length;
    const completedCount = tasks.filter(x => x.completed === 1).length;
    
    const pendingEl = document.getElementById('metric-pending');
    const completedEl = document.getElementById('metric-completed');
    
    if (pendingEl) pendingEl.textContent = pendingCount;
    if (completedEl) completedEl.textContent = completedCount;
}

// --- Profile Rendering ---
function renderProfileTab() {
    if (!currentUser) return;
    
    const initial = currentUser.username.charAt(0).toUpperCase();
    document.getElementById('profile-avatar-letters').textContent = initial;
    document.getElementById('profile-display-name').textContent = currentUser.username;
    document.getElementById('profile-display-email').textContent = currentUser.email;
    
    const bioText = currentUser.bio && currentUser.bio.trim() !== '' ? `"${currentUser.bio}"` : `"${translations[currentUser.language || 'en'].noBio}"`;
    document.getElementById('profile-display-bio').textContent = bioText;
    
    // Join Date formatted
    const date = new Date(currentUser.created_at);
    const joinedStr = date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
    document.getElementById('profile-joined-date').textContent = joinedStr;
    
    // Language display
    const langMap = { en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', hi: 'हिन्दी' };
    document.getElementById('profile-display-lang').textContent = langMap[currentUser.language || 'en'] || 'English';
    
    // Total Completed Tasks
    const completedCount = tasks.filter(x => x.completed === 1).length;
    const totalCount = tasks.length;
    document.getElementById('profile-completed-count').textContent = `${completedCount} / ${totalCount} Tasks`;
}

// --- Calendar Builder Engine ---
function prevMonth() {
    calendarMonth--;
    if (calendarMonth < 0) {
        calendarMonth = 11;
        calendarYear--;
    }
    renderCalendar();
}

function nextMonth() {
    calendarMonth++;
    if (calendarMonth > 11) {
        calendarMonth = 0;
        calendarYear++;
    }
    renderCalendar();
}

function renderCalendar() {
    const gridContainer = document.getElementById('calendar-grid');
    gridContainer.innerHTML = '';
    
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    
    // Set Header Title
    document.getElementById('calendar-month-year').textContent = `${monthNames[calendarMonth]} ${calendarYear}`;
    
    // Weekday headers
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    daysOfWeek.forEach(day => {
        const header = document.createElement('div');
        header.className = 'calendar-day-name';
        header.textContent = day;
        gridContainer.appendChild(header);
    });
    
    // First day of current month
    const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
    // Days in current month
    const numDays = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    
    // Render blank cells before the first of the month
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'calendar-cell empty';
        gridContainer.appendChild(emptyCell);
    }
    
    const todayStr = getFormattedDate(new Date());
    
    // Render day cells
    for (let d = 1; d <= numDays; d++) {
        const cell = document.createElement('div');
        cell.className = 'calendar-cell';
        
        const cellDateStr = `${calendarYear}-${String(calendarMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        
        cell.innerHTML = `<span>${d}</span>`;
        
        // Add tasks indicator dots
        const dayTasks = tasks.filter(t => t.date === cellDateStr);
        if (dayTasks.length > 0) {
            const dotsWrapper = document.createElement('div');
            dotsWrapper.className = 'calendar-task-dots';
            
            // Limit to 3 dots (Personal, Work, Other)
            const categories = new Set(dayTasks.map(t => t.category));
            categories.forEach(cat => {
                const dot = document.createElement('span');
                dot.className = `task-dot ${cat.toLowerCase()}`;
                dotsWrapper.appendChild(dot);
            });
            cell.appendChild(dotsWrapper);
        }
        
        // Add visual identifiers (Today/Selected)
        if (cellDateStr === todayStr) {
            cell.classList.add('today');
        }
        if (cellDateStr === calendarSelectedDate) {
            cell.classList.add('selected');
        }
        
        cell.onclick = () => selectCalendarDay(cellDateStr);
        gridContainer.appendChild(cell);
    }
    
    renderCalendarDayTasks();
}

function selectCalendarDay(dateString) {
    calendarSelectedDate = dateString;
    renderCalendar(); // Re-renders grid to update active highlights
}

function renderCalendarDayTasks() {
    const listContainer = document.getElementById('calendar-day-tasks-list');
    listContainer.innerHTML = '';
    
    // Format Date String nicely
    const dateObj = new Date(calendarSelectedDate + 'T00:00:00'); // enforce local time conversion
    const formattedHeaderStr = dateObj.toLocaleDateString(undefined, { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
    });
    
    document.getElementById('calendar-selected-date-label').textContent = formattedHeaderStr;
    
    const dayTasks = tasks.filter(t => t.date === calendarSelectedDate);
    const lang = currentUser ? currentUser.language || 'en' : 'en';
    const text = translations[lang];

    if (dayTasks.length === 0) {
        listContainer.innerHTML = `
            <div style="text-align:center; padding: 1.5rem; color: var(--text-secondary); opacity: 0.7; font-size: 0.85rem;">
                <p>No tasks scheduled for this day.</p>
                <button class="btn-primary" style="margin-top: 0.75rem; padding: 0.5rem 1rem; font-size: 0.8rem;" onclick="openAddTaskModal('${calendarSelectedDate}')">
                    <i class="material-symbols-outlined" style="font-size: 1rem;">add</i> Add Task
                </button>
            </div>
        `;
        return;
    }
    
    dayTasks.forEach(task => {
        const item = document.createElement('div');
        item.className = 'task-item';
        const isChecked = task.completed === 1;
        
        item.innerHTML = `
            <div class="task-checkbox-wrapper">
                <div class="task-checkbox ${isChecked ? 'checked' : ''}" onclick="toggleTaskCompletion(${task.id}, ${isChecked})"></div>
                <div class="task-details">
                    <span class="task-title">${escapeHTML(task.title)}</span>
                    <div class="task-meta">
                        <span class="task-category-tag ${task.category.toLowerCase()}">${text[task.category.toLowerCase()] || task.category}</span>
                    </div>
                </div>
            </div>
            <button class="btn-delete-task" onclick="handleDeleteTask(${task.id})">
                <i class="material-symbols-outlined" style="font-size: 1.1rem;">delete</i>
            </button>
        `;
        listContainer.appendChild(item);
    });
    
    // Quick Add button at the bottom of calendar tasks list
    const addBtnContainer = document.createElement('div');
    addBtnContainer.style.display = 'flex';
    addBtnContainer.style.justifyContent = 'center';
    addBtnContainer.style.marginTop = '0.5rem';
    addBtnContainer.innerHTML = `
        <button class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.8rem;" onclick="openAddTaskModal('${calendarSelectedDate}')">
            <i class="material-symbols-outlined" style="font-size: 1rem;">add</i> Add Task
        </button>
    `;
    listContainer.appendChild(addBtnContainer);
}

// --- Translation localization UI helper ---
function localizeUI() {
    if (!currentUser) return;
    const lang = currentUser.language || 'en';
    const text = translations[lang];
    
    // Bottom nav bar tabs
    document.querySelector('#nav-dashboard span').textContent = text.dashboard;
    document.querySelector('#nav-tasks span').textContent = text.tasks;
    document.querySelector('#nav-calendar span').textContent = text.calendar;
    document.querySelector('#nav-profile span').textContent = text.profile;
    
    // Filters on Tasks list
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        const fType = btn.getAttribute('data-filter');
        if (fType === 'All') btn.textContent = text.all;
        if (fType === 'Personal') btn.textContent = text.personal;
        if (fType === 'Work') btn.textContent = text.work;
    });
    
    // Update active tab title in Header
    const viewTitle = document.getElementById('app-view-title');
    if (currentTab === 'tasks') viewTitle.textContent = text.tasks;
    else if (currentTab === 'dashboard') viewTitle.textContent = text.dashboard;
    else if (currentTab === 'calendar') viewTitle.textContent = text.calendar;
    else if (currentTab === 'profile') viewTitle.textContent = text.profile;
    
    // Settings forms
    const saveBtn = document.querySelector('#settings-form button span');
    if (saveBtn) saveBtn.textContent = text.saveSettings;
    
    // Headings inside tabs
    const labels = {
        '#tab-dashboard h3 span': text.overview,
        '#settings-form label[for="setting-lang"]': text.prefLanguage,
        '#settings-form label[for="setting-bio"]': text.aboutMe,
        '#settings-form label[for="setting-new-password"]': text.changePassword,
        '#modal-add-task h3': text.addNewTask,
        '#task-form label[for="task-title-input"]': text.taskTitle,
        '#task-form label[for="task-date-input"]': text.dueDate,
        '#task-form button span': text.createTask,
        '#tab-profile .btn-logout': text.logout
    };
    
    // Apply texts dynamically if elements exist
    Object.entries(labels).forEach(([selector, val]) => {
        const el = document.querySelector(selector);
        if (el) {
            // Preserve child icons if any
            const icon = el.querySelector('i');
            if (icon) {
                // Wait, if it has an icon, it's something like <h3><i>icon</i><span>Text</span></h3>
                const span = el.querySelector('span');
                if (span) span.textContent = val;
            } else {
                el.childNodes.forEach(node => {
                    if (node.nodeType === Node.TEXT_NODE) {
                        node.textContent = val;
                    }
                });
            }
        }
    });
}

// Helper: Escape HTML strings to prevent XSS
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}
