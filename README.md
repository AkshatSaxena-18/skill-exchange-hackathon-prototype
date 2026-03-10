# Skill Exchange Hackathon Prototype

A web-based platform for exchanging skills, built as a prototype for hackathon presentation.

## Features

- User authentication via Firebase
- Dashboard for managing skills and bookings
- Booking system for skill exchanges
- Rating system for feedback
- Responsive design

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Firebase (Firestore, Auth)
- Hosting: Static site (can be deployed to Firebase Hosting or similar)

## Setup Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/AkshatSaxena-18/skill-exchange-hackathon-prototype.git
   cd skill-exchange-hackathon-prototype
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure Firebase:
   - Create a Firebase project at https://console.firebase.google.com/
   - Enable Firestore and Authentication
   - Copy your Firebase config to `JS/firebase.js`

4. Start the development server:
   ```bash
   npm start
   ```
   This will open the app at http://localhost:3000

## Project Structure

- `index.html` - Landing page
- `dashboard.html` - User dashboard
- `booking.html` - Booking interface
- `rating.html` - Rating system
- `CSS/style.css` - Stylesheets
- `JS/` - JavaScript files for functionality
- `assets/` - Static assets (images, etc.)

## Scripts

- `npm start` - Start development server
- `npm run lint` - Lint JavaScript files
- `npm run format` - Format code with Prettier

## Deployment

For production, deploy to Firebase Hosting:

```bash
firebase init hosting
firebase deploy
```

## Contributing

This is a hackathon prototype. Feel free to improve and extend.

## License

MIT
