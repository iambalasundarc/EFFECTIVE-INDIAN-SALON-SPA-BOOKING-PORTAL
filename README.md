# Indian Salon Website

A modern, responsive website for an Indian salon built with Flask, HTML, CSS, and JavaScript.

## Features

- **Modern UI/UX Design**: Clean, professional design with Indian-inspired color scheme
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Service Management**: Dynamic service loading and display
- **Online Booking**: Interactive appointment booking system
- **Contact Information**: Easy-to-find contact details and location
- **Smooth Animations**: Modern CSS animations and transitions

## Technologies Used

- **Backend**: Python Flask
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with Google Fonts
- **Icons**: Font Awesome
- **Responsive**: CSS Grid and Flexbox

## Installation

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Run the Flask application:
```bash
python app.py
```

3. Open your browser and navigate to `http://localhost:5000`

## Project Structure

```
Website for salon/
├── app.py                 # Flask application
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css     # Main stylesheet
│   ├── js/
│   │   └── script.js     # JavaScript functionality
│   └── images/           # Image assets
└── README.md
```

## Features Overview

### Services Section
- Dynamic service loading from Flask backend
- Professional service cards with pricing
- Easy-to-read service information

### Booking System
- Interactive booking form
- Date and time selection
- Service selection dropdown
- Form validation and submission

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile devices
- Flexible grid layouts
- Touch-friendly interface

### Modern UX Elements
- Smooth scrolling navigation
- Hover effects and animations
- Loading states and feedback
- Professional color scheme

## Customization

### Adding New Services
Edit the `services` list in `app.py`:

```python
services = [
    {"id": 1, "name": "Service Name", "price": 500, "duration": "45 min"},
    # Add more services here
]
```

### Styling Changes
Modify `static/css/style.css` to customize:
- Colors and themes
- Layout and spacing
- Typography and fonts
- Animations and effects

### Contact Information
Update contact details in `templates/index.html` in the contact section.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is open source and available under the MIT License.