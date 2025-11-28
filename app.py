from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from database import init_db, get_db

app = Flask(__name__)
CORS(app)

# Initialize database
init_db()

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/services')
def get_services():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM services')
    services = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return jsonify(services)

@app.route('/book', methods=['POST'])
def book_appointment():
    data = request.get_json()
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO bookings (name, phone, service_id, date, time) VALUES (?, ?, ?, ?, ?)',
        (data['name'], data['phone'], data['service'], data['date'], data['time'])
    )
    conn.commit()
    conn.close()
    return jsonify({"status": "success", "message": "Appointment booked successfully!"})

@app.route('/bookings')
def get_bookings():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('''
        SELECT b.*, s.name as service_name 
        FROM bookings b 
        JOIN services s ON b.service_id = s.id 
        ORDER BY b.date DESC, b.time DESC
    ''')
    bookings = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return jsonify(bookings)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True, threaded=True)