from flask import Flask, request, jsonify, session, render_template, send_from_directory
import os
import database

app = Flask(__name__, template_folder='templates', static_folder='static')
app.secret_key = os.environ.get('SECRET_KEY', 'antigravity-visual-todo-secret-key-2026')

# Initialize Database on Startup
database.init_db()

@app.route('/')
def index():
    return render_template('index.html')

# --- API Routes ---

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.get_json() or {}
    username = data.get('username', '').strip()
    email = data.get('email', '').strip()
    password = data.get('password', '')

    if not username or not email or not password:
        return jsonify({'success': False, 'message': 'All fields are required.'}), 400

    success, message = database.create_user(username, email, password)
    if success:
        return jsonify({'success': True, 'message': message})
    else:
        return jsonify({'success': False, 'message': message}), 400

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    username_or_email = data.get('username_or_email', '').strip()
    password = data.get('password', '')

    if not username_or_email or not password:
        return jsonify({'success': False, 'message': 'Please enter all credentials.'}), 400

    user = database.verify_user(username_or_email, password)
    if user:
        session['user_id'] = user['id']
        session['username'] = user['username']
        # Return user info without sensitive password_hash
        return jsonify({
            'success': True,
            'user': {
                'id': user['id'],
                'username': user['username'],
                'email': user['email'],
                'theme': user['theme'],
                'language': user['language'],
                'bio': user['bio']
            }
        })
    else:
        return jsonify({'success': False, 'message': 'Invalid username/email or password.'}), 401

@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'success': True, 'message': 'Logged out successfully.'})

@app.route('/api/user', methods=['GET'])
def get_user():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    user = database.get_user_by_id(session['user_id'])
    if user:
        return jsonify({'success': True, 'user': user})
    return jsonify({'success': False, 'message': 'User not found'}), 404

@app.route('/api/user/theme', methods=['POST'])
def update_theme():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    data = request.get_json() or {}
    theme = data.get('theme', 'cool_neutral')
    
    database.update_user_theme(session['user_id'], theme)
    return jsonify({'success': True, 'theme': theme})

@app.route('/api/user/settings', methods=['POST'])
def update_settings():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    data = request.get_json() or {}
    language = data.get('language', 'en')
    bio = data.get('bio', '')
    new_password = data.get('new_password', None)
    
    database.update_user_settings(session['user_id'], language, bio, new_password)
    return jsonify({'success': True, 'message': 'Settings updated successfully.'})

@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    category = request.args.get('category', None)
    if category == 'All':
        category = None
        
    tasks = database.get_tasks(session['user_id'], category)
    return jsonify({'success': True, 'tasks': tasks})

@app.route('/api/tasks', methods=['POST'])
def create_task():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    data = request.get_json() or {}
    title = data.get('title', '').strip()
    category = data.get('category', 'Personal')
    date = data.get('date', '') # Expecting 'YYYY-MM-DD'
    
    if not title:
        return jsonify({'success': False, 'message': 'Task title is required.'}), 400
    if not date:
        return jsonify({'success': False, 'message': 'Task date is required.'}), 400
    if category not in ['Personal', 'Work', 'Other']:
        category = 'Personal'
        
    new_task = database.create_task(session['user_id'], title, category, date)
    if new_task:
        return jsonify({'success': True, 'task': new_task})
    return jsonify({'success': False, 'message': 'Failed to create task.'}), 500

@app.route('/api/tasks/<int:task_id>/complete', methods=['PUT'])
def complete_task(task_id):
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
    
    data = request.get_json() or {}
    completed = data.get('completed', False)
    
    success = database.update_task_completion(session['user_id'], task_id, completed)
    if success:
        return jsonify({'success': True, 'message': 'Task status updated.'})
    return jsonify({'success': False, 'message': 'Task not found or not modified.'}), 404

@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401
        
    success = database.delete_task(session['user_id'], task_id)
    if success:
        return jsonify({'success': True, 'message': 'Task deleted.'})
    return jsonify({'success': False, 'message': 'Task not found.'}), 404

if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)
