# MindGuard Frontend

React frontend for the Mental Health Monitoring System. A modern, responsive web application for mental health tracking with PHQ-9 assessments, mood ratings, and AI-powered insights.

## Features

- **User Authentication**: Login and registration with JWT tokens
- **PHQ-9 Assessment**: Interactive depression screening questionnaire
- **Mood Tracking**: Daily mood ratings with visual feedback
- **Pendulum Game**: Calming interactive pendulum animation
- **Voice Recording**: Audio-based emotion detection
- **History & Trends**: Visual charts showing progress over time
- **AI Feedback**: Personalized insights powered by Groq AI
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **HTTP Client**: Axios

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Backend API running (see backend README)

## Installation

### 1. Navigate to Frontend Directory

```bash
cd frontend
```

### 2. Install Dependencies

**Using npm:**
```bash
npm install
```

**Using yarn:**
```bash
yarn install
```

### 3. Configure Environment Variables

Create a `.env` file in the frontend directory:

```bash
# Copy the example file
copy .env.example .env  # Windows
# or
cp .env.example .env    # macOS/Linux
```

Edit `.env` with your backend URL:

```env
# Backend API URL
VITE_API_URL=http://localhost:8000
```

> **Note**: For production, set `VITE_API_URL` to your deployed backend URL (e.g., `https://api.yourdomain.com`)

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── main.jsx           # Application entry point
│   ├── App.jsx            # Main app component with routing
│   ├── index.css          # Global styles (Tailwind)
│   ├── components/
│   │   ├── common/        # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── Pendulum.jsx
│   │   │   └── ProgressBar.jsx
│   │   ├── game/          # Game components
│   │   │   └── PendulumGame.jsx
│   │   ├── history/       # History components
│   │   │   └── HistoryChart.jsx
│   │   ├── phq9/          # PHQ-9 assessment
│   │   │   └── PHQ9Form.jsx
│   │   ├── rating/        # Mood rating
│   │   │   └── RatingForm.jsx
│   │   ├── results/       # Results display
│   │   │   └── ResultsDisplay.jsx
│   │   └── voice/         # Voice recording
│   │       └── VoiceRecorder.jsx
│   ├── context/           # React context
│   │   └── UserContext.jsx
│   ├── pages/             # Page components
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── HistoryPage.jsx
│   │   └── PrivacyPage.jsx
│   ├── services/          # API services
│   │   └── api.js
│   └── utils/             # Utilities
│       └── constants.js
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── Dockerfile
├── nginx.conf
└── README.md
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Main dashboard with assessment options |
| Login | `/login` | User login form |
| Register | `/register` | New user registration |
| History | `/history` | Assessment and rating history |
| Privacy | `/privacy` | Privacy policy page |

## Components

### Common Components

- **Button**: Reusable button with variants (primary, secondary, outline)
- **Card**: Container component with consistent styling
- **Loading**: Loading spinner animation
- **Pendulum**: Animated pendulum visualization
- **ProgressBar**: Progress indicator for assessments

### Feature Components

- **PHQ9Form**: Interactive PHQ-9 questionnaire
- **RatingForm**: Mood rating slider with emoji feedback
- **VoiceRecorder**: Audio recording and emotion analysis
- **ResultsDisplay**: Assessment results with AI feedback
- **HistoryChart**: Charts for viewing trends over time
- **PendulumGame**: Interactive calming game

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | No | Backend API URL (default: relative `/api`) |

## Building for Production

### Build the Application

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Set environment variable in Vercel dashboard:
   - `VITE_API_URL`: Your backend API URL

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist/` folder to Netlify

3. Set environment variable:
   - `VITE_API_URL`: Your backend API URL

## Docker

### Build Image

```bash
docker build --build-arg VITE_API_URL=http://localhost:8000 -t mindguard-frontend .
```

### Run Container

```bash
docker run -p 80:80 mindguard-frontend
```

### Using Docker Compose

From the project root:

```bash
docker-compose up frontend
```

## Development Tips

### Hot Module Replacement (HMR)

Vite provides fast HMR. Changes to components are reflected instantly in the browser without full page reload.

### API Proxy (Optional)

For development, you can configure a proxy in `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      }
    }
  }
})
```

### Tailwind CSS

This project uses Tailwind CSS for styling. The configuration is in `tailwind.config.js`.

To add custom styles:
1. Use Tailwind utility classes in components
2. Add custom styles in `index.css` using `@layer` directives
3. Extend theme in `tailwind.config.js`

## Troubleshooting

### Port Already in Use

If port 5173 is in use, Vite will automatically use the next available port.

### API Connection Issues

1. Ensure the backend is running
2. Check `VITE_API_URL` in `.env`
3. Verify CORS is configured on the backend

### Build Errors

1. Delete `node_modules` and reinstall:
   ```bash
   rm -rf node_modules
   npm install
   ```

2. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

### Environment Variables Not Loading

- Variables must be prefixed with `VITE_` to be exposed to the client
- Restart the dev server after changing `.env`
- Variables are embedded at build time, not runtime

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `npm run lint`
5. Submit a pull request

## License

MIT License
