import unittest
import json
import os
import sqlite3
import app
import database

class TodoAppTestCase(unittest.TestCase):
    def setUp(self):
        # Override the database path for testing to avoid touching dev database
        self.db_fd = 'test_todo.db'
        database.DATABASE_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), self.db_fd)
        
        # Enable testing mode in Flask
        app.app.config['TESTING'] = True
        app.app.config['WTF_CSRF_ENABLED'] = False
        self.app = app.app.test_client()
        
        # Initialize test database
        database.init_db()

    def tearDown(self):
        # Clean up database file after test runs
        if os.path.exists(database.DATABASE_PATH):
            os.remove(database.DATABASE_PATH)

    def register_user(self, username, email, password):
        return self.app.post('/api/signup', data=json.dumps({
            'username': username,
            'email': email,
            'password': password
        }), content_type='application/json')

    def login_user(self, username_or_email, password):
        return self.app.post('/api/login', data=json.dumps({
            'username_or_email': username_or_email,
            'password': password
        }), content_type='application/json')

    def logout_user(self):
        return self.app.post('/api/logout')

    # --- Test Cases ---

    def test_app_index_renders(self):
        response = self.app.get('/')
        self.assertEqual(response.status_code, 200)
        self.assertIn(b'Aesthetic Theme-Based To-Do List', response.data)

    def test_user_registration_and_login(self):
        # Register user
        reg_response = self.register_user('alex', 'alex@example.com', 'mypassword123')
        self.assertEqual(reg_response.status_code, 200)
        reg_data = json.loads(reg_response.data)
        self.assertTrue(reg_data['success'])

        # Try to register duplicate
        reg_dup_response = self.register_user('alex', 'alex2@example.com', 'mypassword123')
        self.assertEqual(reg_dup_response.status_code, 400)
        
        # Verify login failure
        login_fail_response = self.login_user('alex', 'wrongpass')
        self.assertEqual(login_fail_response.status_code, 401)

        # Verify login success
        login_success_response = self.login_user('alex@example.com', 'mypassword123')
        self.assertEqual(login_success_response.status_code, 200)
        login_data = json.loads(login_success_response.data)
        self.assertTrue(login_data['success'])
        self.assertEqual(login_data['user']['username'], 'alex')

    def test_theme_and_settings_persistence(self):
        # Setup: register and login
        self.register_user('bob', 'bob@example.com', 'pass123')
        self.login_user('bob', 'pass123')

        # Update Theme to Pink Fantasy
        theme_response = self.app.post('/api/user/theme', data=json.dumps({
            'theme': 'pink-fantasy'
        }), content_type='application/json')
        self.assertEqual(theme_response.status_code, 200)
        theme_data = json.loads(theme_response.data)
        self.assertEqual(theme_data['theme'], 'pink-fantasy')

        # Update Settings
        settings_response = self.app.post('/api/user/settings', data=json.dumps({
            'language': 'es',
            'bio': 'Organizing my life, one step at a time.',
            'new_password': 'newpassword123'
        }), content_type='application/json')
        self.assertEqual(settings_response.status_code, 200)

        # Get User details to verify settings
        user_response = self.app.get('/api/user')
        self.assertEqual(user_response.status_code, 200)
        user_data = json.loads(user_response.data)
        self.assertEqual(user_data['user']['theme'], 'pink-fantasy')
        self.assertEqual(user_data['user']['language'], 'es')
        self.assertEqual(user_data['user']['bio'], 'Organizing my life, one step at a time.')

        # Try to login with new password
        self.logout_user()
        login_old_pass = self.login_user('bob', 'pass123')
        self.assertEqual(login_old_pass.status_code, 401)

        login_new_pass = self.login_user('bob', 'newpassword123')
        self.assertEqual(login_new_pass.status_code, 200)

    def test_task_operations_crud(self):
        # Register and Login
        self.register_user('carol', 'carol@example.com', 'cpass123')
        self.login_user('carol', 'cpass123')

        # Create Personal Task
        t1_response = self.app.post('/api/tasks', data=json.dumps({
            'title': 'Read a book',
            'category': 'Personal',
            'date': '2026-07-03'
        }), content_type='application/json')
        self.assertEqual(t1_response.status_code, 200)
        t1_data = json.loads(t1_response.data)
        self.assertTrue(t1_data['success'])
        task_id = t1_data['task']['id']

        # Create Work Task
        t2_response = self.app.post('/api/tasks', data=json.dumps({
            'title': 'Complete project code',
            'category': 'Work',
            'date': '2026-07-04'
        }), content_type='application/json')
        self.assertEqual(t2_response.status_code, 200)

        # Retrieve Tasks (All)
        tasks_all_response = self.app.get('/api/tasks')
        self.assertEqual(tasks_all_response.status_code, 200)
        tasks_all = json.loads(tasks_all_response.data)['tasks']
        self.assertEqual(len(tasks_all), 2)

        # Retrieve Tasks filtered by Category Work
        tasks_work_response = self.app.get('/api/tasks?category=Work')
        self.assertEqual(tasks_work_response.status_code, 200)
        tasks_work = json.loads(tasks_work_response.data)['tasks']
        self.assertEqual(len(tasks_work), 1)
        self.assertEqual(tasks_work[0]['title'], 'Complete project code')

        # Complete Task
        complete_response = self.app.put(f'/api/tasks/{task_id}/complete', data=json.dumps({
            'completed': True
        }), content_type='application/json')
        self.assertEqual(complete_response.status_code, 200)

        # Retrieve all tasks to check completed field
        tasks_all_updated = json.loads(self.app.get('/api/tasks').data)['tasks']
        t1_updated = next(t for t in tasks_all_updated if t['id'] == task_id)
        self.assertEqual(t1_updated['completed'], 1)

        # Delete Task
        delete_response = self.app.delete(f'/api/tasks/{task_id}')
        self.assertEqual(delete_response.status_code, 200)

        # Retrieve tasks again
        tasks_after_delete = json.loads(self.app.get('/api/tasks').data)['tasks']
        self.assertEqual(len(tasks_after_delete), 1)
        self.assertEqual(tasks_after_delete[0]['title'], 'Complete project code')

if __name__ == '__main__':
    unittest.main()
