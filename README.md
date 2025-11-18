# Quick Contact Share (QCS) - Frontend

A modern React SPA for creating and sharing digital contact cards with social media integration.

## Features

- 🔐 JWT-based authentication with OAuth (Google & Facebook)
- 📇 Create and manage multiple contact cards
- 🔗 Share cards via unique URLs
- 📸 Download cards as PNG images
- 🌓 Dark/Light theme toggle
- 📱 Fully responsive design
- ⚡ Fast and modern UI with Tailwind CSS

## Tech Stack

- React 18
- React Router v6
- Tailwind CSS
- Axios (API calls)
- React Icons
- html2canvas (image generation)
- Context API (state management)

## Prerequisites

- Node.js 14+ and npm
- Backend API running (see qcs-backend)

## Installation

1. Navigate to frontend directory
```bash
cd qcs-frontend
```

2. Install dependencies
```bash
npm install
```

3. Configure environment
```bash
cp .env.example .env
# Edit .env if your backend runs on a different port
```

4. Start development server
```bash
npm start
```

The app will open at `http://localhost:3000`

## Available Scripts

### `npm start`
Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner in interactive watch mode.

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.js       # Navigation bar with theme toggle
│   └── PrivateRoute.js # Protected route wrapper
├── contexts/           # React Context providers
│   ├── AuthContext.js  # Authentication state
│   └── ThemeContext.js # Theme state (dark/light)
├── pages/             # Page components
│   ├── Home.js        # Landing page
│   ├── Login.js       # Login page
│   ├── Signup.js      # Registration page
│   ├── Dashboard.js   # User's cards dashboard
│   ├── CardForm.js    # Create/Edit card form
│   └── CardView.js    # Public card view
├── services/          # API services
│   └── api.js         # API client and endpoints
├── App.js            # Main app with routing
└── index.js          # Entry point
```

## Features Overview

### Authentication
- Email/Password registration and login
- Google OAuth integration
- Facebook OAuth integration
- JWT token management
- Automatic token refresh
- Protected routes

### Card Management
- Create unlimited contact cards
- Upload profile photos
- Add contact details (email, mobile, PAN, Adhaar)
- Add social media links (Facebook, Instagram, Twitter, YouTube)
- Edit existing cards
- Delete cards
- View all your cards in dashboard

### Sharing
- Each card gets a unique shareable URL
- Copy link to clipboard
- Native share API support
- Public access without login

### Image Export
- Download cards as PNG images
- Client-side generation using html2canvas
- Maintains card styling in image

### Theme
- Toggle between dark and light modes
- Persistent theme preference
- System preference detection
- Smooth transitions

## API Integration

The frontend communicates with the Rails backend API:

- `POST /api/signup` - User registration
- `POST /api/login` - User login
- `DELETE /api/logout` - User logout
- `GET /api/users/:user_id/cards` - Get all user cards
- `POST /api/users/:user_id/cards` - Create new card
- `GET /api/users/:user_id/cards/:id` - Get specific card
- `PATCH /api/users/:user_id/cards/:id` - Update card
- `DELETE /api/users/:user_id/cards/:id` - Delete card
- `GET /api/cards/:share_token` - Public card access

## Environment Variables

- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:3001/api)

## Building for Production

1. Build the app
```bash
npm run build
```

2. The `build` folder contains optimized production files

3. Deploy to your hosting service (Netlify, Vercel, etc.)

### Deployment Notes

- Update `REACT_APP_API_URL` to your production API URL
- Configure CORS in backend to allow your frontend domain
- Set up OAuth redirect URLs for production domain

## Theme Customization

The app uses Tailwind CSS with a custom theme. Edit `tailwind.config.js` to customize:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### CORS Errors
Ensure the backend CORS configuration includes your frontend URL.

### OAuth Not Working
- Check OAuth credentials in backend `.env`
- Verify redirect URLs in OAuth provider settings
- Backend must be running for OAuth callbacks

### Images Not Loading
- Check Active Storage configuration in backend
- Verify image URLs in API responses

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT

## Support

For issues and questions, please create an issue in the repository.
