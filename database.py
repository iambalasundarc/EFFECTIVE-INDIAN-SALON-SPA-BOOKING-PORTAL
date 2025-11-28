import sqlite3
from datetime import datetime

def init_db():
    conn = sqlite3.connect('salon.db')
    cursor = conn.cursor()
    
    # Create services table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS services (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price INTEGER NOT NULL,
            duration TEXT NOT NULL
        )
    ''')
    
    # Create bookings table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            phone TEXT NOT NULL,
            service_id INTEGER NOT NULL,
            date TEXT NOT NULL,
            time TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (service_id) REFERENCES services (id)
        )
    ''')
    
    # Check if services exist
    cursor.execute('SELECT COUNT(*) FROM services')
    if cursor.fetchone()[0] == 0:
        # Insert default services
        services = [
            ("Hair Cut & Styling", 500, "45 min"),
            ("Hair Coloring", 2000, "2 hours"),
            ("Facial Treatment", 800, "60 min"),
            ("Bridal Makeup", 5000, "3 hours"),
            ("Manicure & Pedicure", 600, "45 min"),
            ("Threading", 150, "15 min")
        ]
        cursor.executemany('INSERT INTO services (name, price, duration) VALUES (?, ?, ?)', services)
    
    conn.commit()
    conn.close()

def get_db():
    conn = sqlite3.connect('salon.db')
    conn.row_factory = sqlite3.Row
    return conn

if __name__ == '__main__':
    init_db()
    print("Database initialized successfully!")
