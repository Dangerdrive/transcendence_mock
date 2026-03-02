# Transcendence Mock

A mock banking application built with vanilla HTML, CSS, and JavaScript. This is a mock implementation designed to showcase the UI/UX of a banking application on GitHub Pages.

## Features

- **Authentication**: Pre-authenticated with mock user (Finn Mertens)
- **Dashboard**: View balance, income, expenses, and transaction history
- **Profile**: User profile management
- **Dark/Light Theme**: Toggle between light and dark themes
- **Responsive Design**: Works on desktop and mobile devices
- **Mock API**: All API calls are simulated with mock data

## Project Structure

```
├── index.html           # Main HTML file
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   ├── app.js          # Main application logic and routing
│   ├── views/          # View components
│   │   ├── login.js
│   │   ├── register.js
│   │   ├── dashboard.js
│   │   ├── profile.js
│   │   └── terms.js
│   └── services/
│       └── api.js      # Mock API service
└── README.md
```

## Mock Credentials

The app comes pre-authenticated with:
- **Email**: finn@ooo.com
- **Password**: password123

You can also login with:
- **Email**: test@example.com
- **Password**: password123

## Getting Started

### Local Development

1. Clone the repository
```bash
git clone https://github.com/yourusername/transcendence_mock.git
cd transcendence_mock
```

2. Start a local server
```bash
# Using Python 3
python3 -m http.server 8000

# Or using Node.js http-server
npx http-server
```

3. Open your browser and navigate to:
```
http://localhost:8000
```

### GitHub Pages Deployment

1. Create a repository on GitHub named `transcendence_mock`

2. Push the code to GitHub:
```bash
git add .
git commit -m "Initial commit: Mock banking application"
git branch -M main
git remote add origin https://github.com/yourusername/transcendence_mock.git
git push -u origin main
```

3. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Set source to "Deploy from a branch"
   - Select "main" branch and "/ (root)" folder
   - Save

4. Access your app at:
```
https://yourusername.github.io/transcendence_mock/
```

## Mock Data

### Dashboard
- **Balance**: $12,450.00
- **Income**: $3,200.00
- **Expenses**: $1,580.00
- **Transactions**: 5 mock transactions with various statuses

### Profile
- **Name**: Finn Mertens
- **Email**: finn@ooo.com
- **Profile Picture**: Sample image

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+ modules)
- localStorage for client-side data persistence

## Features Implemented

- ✅ Hash-based routing
- ✅ Theme switching (dark/light)
- ✅ Mock authentication
- ✅ Pre-authenticated session
- ✅ Mock dashboard data
- ✅ Mock user profile
- ✅ Responsive design

## Notes

- This is a UI/UX mock implementation
- No backend server required
- All data is stored in localStorage
- Perfect for prototyping and design reviews

## License

MIT
