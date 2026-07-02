import sqlite3
import os
from werkzeug.security import generate_password_hash, check_password_hash

DATABASE_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'todo.db')

def get_db_connection():
    conn = sqlite3.connect(DATABASE_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Create users table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            theme TEXT DEFAULT 'cool_neutral',
            language TEXT DEFAULT 'en',
            bio TEXT DEFAULT '',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Create tasks table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            title TEXT NOT NULL,
            category TEXT NOT NULL CHECK(category IN ('Personal', 'Work', 'Other')),
            date TEXT NOT NULL, -- YYYY-MM-DD format
            completed INTEGER DEFAULT 0 CHECK(completed IN (0, 1)),
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        )
    ''')
    
    conn.commit()
    conn.close()

def create_user(username, email, password):
    conn = get_db_connection()
    cursor = conn.cursor()
    password_hash = generate_password_hash(password)
    try:
        cursor.execute(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
            (username, email, password_hash)
        )
        conn.commit()
        return True, "User registered successfully."
    except sqlite3.IntegrityError as e:
        error_msg = str(e)
        if "username" in error_msg:
            return False, "Username already exists."
        elif "email" in error_msg:
            return False, "Email already exists."
        return False, "User registration failed."
    finally:
        conn.close()

def verify_user(username_or_email, password):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'SELECT * FROM users WHERE username = ? OR email = ?',
        (username_or_email, username_or_email)
    )
    user = cursor.fetchone()
    conn.close()
    
    if user and check_password_hash(user['password_hash'], password):
        return dict(user)
    return None

def get_user_by_id(user_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT id, username, email, theme, language, bio, created_at FROM users WHERE id = ?', (user_id,))
    user = cursor.fetchone()
    conn.close()
    return dict(user) if user else None

def update_user_theme(user_id, theme):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('UPDATE users SET theme = ? WHERE id = ?', (theme, user_id))
    conn.commit()
    conn.close()

def update_user_settings(user_id, language, bio, new_password=None):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    if new_password:
        password_hash = generate_password_hash(new_password)
        cursor.execute(
            'UPDATE users SET language = ?, bio = ?, password_hash = ? WHERE id = ?',
            (language, bio, password_hash, user_id)
        )
    else:
        cursor.execute(
            'UPDATE users SET language = ?, bio = ? WHERE id = ?',
            (language, bio, user_id)
        )
    
    conn.commit()
    conn.close()

def get_tasks(user_id, category=None):
    conn = get_db_connection()
    cursor = conn.cursor()
    if category:
        cursor.execute(
            'SELECT * FROM tasks WHERE user_id = ? AND category = ? ORDER BY date ASC, created_at DESC',
            (user_id, category)
        )
    else:
        cursor.execute(
            'SELECT * FROM tasks WHERE user_id = ? ORDER BY date ASC, created_at DESC',
            (user_id,)
        )
    tasks = cursor.fetchall()
    conn.close()
    return [dict(task) for task in tasks]

def create_task(user_id, title, category, date):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO tasks (user_id, title, category, date) VALUES (?, ?, ?, ?)',
        (user_id, title, category, date)
    )
    task_id = cursor.lastrowid
    conn.commit()
    
    # Retrieve the newly created task to return it
    cursor.execute('SELECT * FROM tasks WHERE id = ?', (task_id,))
    new_task = cursor.fetchone()
    conn.close()
    return dict(new_task) if new_task else None

def update_task_completion(user_id, task_id, completed):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'UPDATE tasks SET completed = ? WHERE id = ? AND user_id = ?',
        (1 if completed else 0, task_id, user_id)
    )
    conn.commit()
    conn.close()
    return cursor.rowcount > 0

def delete_task(user_id, task_id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM tasks WHERE id = ? AND user_id = ?', (task_id, user_id))
    conn.commit()
    conn.close()
    return cursor.rowcount > 0
