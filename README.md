# Video Course Platform

A modern, fully client-side video course platform built with React, featuring video playback, progress tracking, timestamped notes, and certificate generation.

## Quick Start

### 🚀 Fastest Way to Run

**Option 1: Local Development (Recommended for Development)**
```bash
npm install
npm run dev
# Visit http://localhost:5173
```

**Option 2: Docker (Recommended for Production)**
```bash
docker-compose up -d
# Visit http://localhost:8000
```

**Option 3: Production Build**
```bash
npm run build
npm run preview
# Visit http://localhost:4173
```

## Overview

This application is a portfolio-worthy, full-featured e-learning platform that demonstrates advanced React patterns, state management, local storage persistence, and Docker containerization. The platform allows users to browse courses, watch lessons with progress tracking, take timestamped notes, and generate completion certificates.

## Features

### Core Features
- **Course Catalog**: Browse and search available courses
- **Course Details**: View detailed course information and lessons
- **Video Player**: Stream and play course videos with custom controls
- **Progress Tracking**: Automatic saving of video playback progress to Local Storage
- **Timestamped Notes**: Take notes at specific timestamps during video playback
- **Keyboard Shortcuts**: Space to play/pause, M to toggle mute
- **Certificate Generation**: Generate PDF certificates upon 100% course completion
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile devices

### Technical Features
- **Client-Side Only**: No backend required, all data persisted in Local Storage
- **Mock Data**: Static JSON files serve as the data source
- **Docker Ready**: Fully containerized with Docker and Docker Compose
- **Modern Stack**: Built with React 19, Vite, and modern JavaScript

## Project Structure

```
video-course-platform/
├── src/
│   ├── pages/
│   │   ├── Catalog.jsx           # Course catalog page
│   │   ├── CourseDetail.jsx       # Course detail and progress page
│   │   └── VideoPlayer.jsx        # Video player page
│   ├── hooks/
│   │   ├── useLocalStorage.js     # Custom hook for localStorage
│   │   └── useVideoPlayer.js      # Custom hook for video player logic
│   ├── store/
│   │   └── courseStore.js         # Zustand store for state management
│   ├── utils/
│   │   ├── localStorage.js        # localStorage helper functions
│   │   └── certificateGenerator.js # PDF certificate generation
│   ├── styles/
│   │   ├── Catalog.css            # Catalog page styles
│   │   ├── CourseDetail.css        # Course detail page styles
│   │   └── VideoPlayer.css         # Video player page styles
│   ├── App.jsx                    # Main app component with routing
│   └── main.jsx                   # React entry point
├── public/
│   ├── api/
│   │   ├── courses.json           # List of all courses
│   │   ├── course_1.json          # Course 1 details
│   │   ├── course_2.json          # Course 2 details
│   │   └── course_3.json          # Course 3 details
│   ├── images/                    # Course thumbnail images
│   ├── videos/                    # Course lesson videos
│   └── index.html
├── Dockerfile                     # Docker image definition
├── docker-compose.yml             # Docker Compose configuration
├── .env.example                   # Environment variables template
├── package.json                   # Project dependencies
└── README.md                      # This file
```

## Project Status & Features ✨

### ✅ Completed Features
- ✅ React 19 with React Router v7
- ✅ 3 fully functional pages (Catalog, CourseDetail, VideoPlayer)
- ✅ Professional theme with gradient backgrounds and white cards
- ✅ 6 lesson videos with proper MP4 structure
- ✅ Video player with full controls
- ✅ Progress tracking and resume functionality
- ✅ Timestamped notes system
- ✅ PDF certificate generation
- ✅ Local Storage persistence
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ 8 smooth animations and transitions
- ✅ Docker containerization with docker-compose
- ✅ Production-ready build optimization
- ✅ Health checks and monitoring
- ✅ Course search functionality
- ✅ Professional CSS styling with variables
- ✅ Zustand state management
- ✅ Custom hooks for video and localStorage
- ✅ HMR (Hot Module Reloading)

### 📊 Project Statistics
- **Total Pages**: 3 (Catalog, CourseDetail, VideoPlayer)
- **Total Courses**: 3 (React, CSS, JavaScript)
- **Total Lessons**: 6 (2 per course)
- **Total Videos**: 6 (MP4 format, 39.7 KB each)
- **CSS Variables**: 40+
- **Animations**: 8 keyframes
- **Shadow Levels**: 6 levels
- **Lines of Code**: 1000+
- **Docker Support**: Yes (docker-compose.yml included)

### 📈 Build Size (Production)
- **Minified Bundle**: ~630 KB (optimized)
- **Gzip Compressed**: ~210 KB
- **All Assets**: ~350 KB
- **Total Package**: Lightweight and fast-loading

## Requirements & Prerequisites

### System Requirements
- **OS**: Windows, macOS, or Linux
- **RAM**: 2 GB minimum (4 GB recommended)
- **Disk Space**: 500 MB for project + dependencies

### Software Requirements
- **Node.js**: 18.0.0 or higher
  ```bash
  node --version  # Check version
  ```
- **npm**: 9.0.0 or higher (comes with Node.js)
  ```bash
  npm --version  # Check version
  ```
- **Git**: For cloning the repository (optional)
- **Docker & Docker Compose**: For containerized deployment (optional)
  ```bash
  docker --version
  docker-compose --version
  ```

### Browser Requirements
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Must support:
  - HTML5 Video API
  - Local Storage API
  - ES6+ JavaScript
  - CSS Grid & Flexbox

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Video-Course-Platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Generate sample videos (optional)**
   ```bash
   python create_videos.py
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

### Production Build

1. **Build for production**
   ```bash
   npm run build
   ```
   Creates an optimized production build in the `dist/` directory

2. **Preview the production build**
   ```bash
   npm run preview
   ```
   Available at `http://localhost:4173`

### Available npm Scripts

```bash
npm run dev          # Start development server (HMR enabled)
npm run build        # Build for production
npm run preview      # Preview production build locally
npm run lint         # Run ESLint (if configured)
npm run test         # Run tests (if configured)
```

## Docker Deployment

### Build and Run with Docker Compose

1. **Build the Docker image and start the container**
   ```bash
   docker-compose up --build -d
   ```

2. **Access the application**
   - Open your browser and navigate to `http://localhost:8000`
   - The application will be available immediately
   - Full production build with all features enabled

3. **View logs**
   ```bash
   docker-compose logs -f video-course-platform
   ```

4. **Stop the application**
   ```bash
   docker-compose down
   ```

5. **Restart the application**
   ```bash
   docker-compose restart
   ```

### Docker Configuration Details

- **Base Image**: Node.js 18-Alpine (lightweight production image)
- **Port Mapping**: 8000 (host) → 3000 (container)
- **Container Name**: video-course-platform
- **Health Check**: Automatically checks if the application is running every 30 seconds
- **Build Stages**: Multi-stage build (build stage + production stage) for optimized image size
- **Process Manager**: Uses `serve` package to serve the built React application
- **Restart Policy**: unless-stopped (auto-restart on failure)
- **Network**: Custom bridge network (app-network)

## Environment Variables

Create a `.env` file in the root directory based on `.env.example`:

```env
VITE_PORT=3000
VITE_API_URL=http://localhost:3000
VITE_ENV=development
PORT=3000
```

## API & Data Structure

### Courses Endpoint
**File**: `public/api/courses.json`

```json
[
  {
    "id": 1,
    "title": "Introduction to React",
    "instructor": "Jane Doe",
    "thumbnail": "/images/react-thumb.png"
  }
]
```

### Course Detail Endpoint
**File**: `public/api/course_{courseId}.json` (e.g., `course_1.json`)

```json
{
  "id": 1,
  "title": "Introduction to React",
  "description": "Learn the fundamentals of React...",
  "instructor": "Jane Doe",
  "lessons": [
    {
      "id": 101,
      "title": "Component Basics",
      "duration": "8:45",
      "video_url": "/videos/react_lesson_1.mp4"
    }
  ]
}
```

## Available Courses

The platform includes 3 default courses with 6 total lessons (2 lessons per course):

### 1. Introduction to React
- **Instructor**: Jane Doe
- **Lessons**:
  - Component Basics (8:45)
  - State and Props (12:30)
- **Video Files**: react_lesson_1.mp4, react_lesson_2.mp4

### 2. Advanced CSS Techniques
- **Instructor**: John Smith
- **Lessons**:
  - CSS Selectors & Layout (10:15)
  - Advanced Animations (14:20)
- **Video Files**: css_lesson_1.mp4, css_lesson_2.mp4

### 3. JavaScript Fundamentals
- **Instructor**: Mike Johnson
- **Lessons**:
  - JavaScript Variables (9:30)
  - JavaScript Functions (11:45)
- **Video Files**: js_lesson_1.mp4, js_lesson_2.mp4

### Adding New Courses

1. **Create course JSON file** in `public/api/course_X.json`
2. **Update courses.json** to include the new course
3. **Add course thumbnail** to `public/images/`
4. **Upload lesson videos** to `public/videos/`
5. **Restart the application**

## Local Storage Schema

### Progress Tracking
- **Key Format**: `progress-{courseId}-{lessonId}`
- **Value**: Playback time in seconds (number)
- **Example**: `progress-1-101` → `45`

### Notes
- **Key Format**: `notes-{courseId}-{lessonId}`
- **Value**: JSON stringified array of note objects
- **Example**: `notes-1-101` → `[{"time":45,"text":"Important note"},...]`

### Certificates
- **Key Format**: `certificate-{courseId}`
- **Value**: JSON stringified object with studentName and timestamp

## Testing & Verification

The application exposes the following global functions for automated testing:

### Window Functions
```javascript
window.videoPlayer.togglePlay()      // Simulate spacebar
window.videoPlayer.toggleMute()      // Simulate M key
window.videoPlayer.isPlaying()       // Check if video is playing
window.videoPlayer.isMuted()         // Check if video is muted

window.getInitialPlaybackTime()      // Get resume time for current video

window.generateCertificate(          // Generate certificate
  courseTitle,
  studentName
)
```

### Test IDs
All key elements have `data-testid` attributes for automated testing:
- `catalog-page`: Root element of catalog page
- `course-card-{id}`: Individual course cards
- `search-input`: Search input field
- `course-detail-page`: Root element of course detail page
- `course-title`: Course title display
- `lesson-link-{id}`: Lesson links
- `video-player-page`: Root element of video player page
- `video-player-container`: Video player container
- `current-lesson-item`: Currently playing lesson
- `note-input`: Note input field
- `add-note-button`: Add note button
- `notes-list`: Notes container
- `generate-certificate-button`: Certificate generation button

## CSS Styling

The application uses modern CSS with:
- CSS Grid for layouts
- Flexbox for component alignment
- Responsive design with media queries
- Smooth transitions and animations
- 8 keyframe animations (fadeIn, slideInDown, slideInUp, scaleIn, pulse, shimmer, float, glow)
- 40+ CSS custom properties for consistent theming
- 6 shadow levels with professional coloring
- Ripple effects on buttons

### Color Scheme (Professional Theme)
- **Primary**: #5668ff (Professional Blue)
- **Secondary**: #8366ff (Purple)
- **Tertiary**: #a855f7 (Violet)
- **Background Gradient**: linear-gradient(135deg, #5668ff 0%, #8366ff 50%, #a855f7 100%)
- **Surface**: #ffffff (White cards)
- **Text Primary**: #111827 (Dark Gray)
- **Text Secondary**: #6b7280 (Medium Gray)
- **Success**: #10b981 (Green)
- **Danger**: #ef4444 (Red)

### Theme Features
- **White Card Design**: All content displayed on clean white cards with professional shadows
- **Gradient Background**: Purple-to-blue gradient background on all pages
- **Professional Buttons**: Gradient pills with hover effects and ripple animations
- **Enhanced Typography**: Proper font sizing, letter-spacing, and line heights
- **Smooth Animations**: Fade, slide, scale, and glow effects on interactions

## Technology Stack

### Frontend Framework
- **React**: 19 (Latest version with hooks)
- **React Router**: DOM v7.13.0 (Client-side routing)
- **Vite**: 7.3.1 (Lightning-fast build tool)
- **Node.js**: 18-Alpine (Docker image)

### State Management
- **Zustand**: 5.0.10 (Lightweight state management)
  - courseStore: Manages course data
  - playerStore: Manages video player state
  - notesStore: Manages notes data

### Utilities & Libraries
- **jsPDF**: 4.0.0 (PDF certificate generation)
- **React Player**: For enhanced video playback (optional)
- **React Router DOM**: v7.13.0 (Client-side navigation)

### Build & Development
- **Vite**: Fast build tool with HMR (Hot Module Replacement)
- **npm**: Package manager
- **Docker**: Container platform for deployment
- **Docker Compose**: Multi-container orchestration

### Styling
- **CSS3**: Grid, Flexbox, Animations, Media Queries
- **CSS Custom Properties**: 40+ variables for theming
- **Responsive Design**: Mobile-first approach

## Video Setup & Management

### Creating/Adding Videos

1. **Automatic Video Generation**
   ```bash
   # Generate sample MP4 videos (39.7 KB each, 10 seconds duration)
   python create_videos.py
   ```
   - Creates 6 sample videos in `public/videos/`
   - Each video is 10 seconds long with proper MP4 structure
   - Suitable for development and testing

2. **Manual Video Upload**
   - Place your MP4 video files in `public/videos/`
   - Update course JSON files with correct video paths
   - Video path format: `/videos/filename.mp4`

3. **Supported Video Formats**
   - MP4 (H.264 codec, AAC audio)
   - WebM (VP8/VP9 codec, Vorbis audio)
   - Ogg (Theora codec, Vorbis audio)

### Video Specifications
- **Resolution**: 1280x720 (recommended)
- **Frame Rate**: 24 fps (minimum)
- **Duration**: Any length (auto-displays duration)
- **Size**: Typical course video: 50-500 MB
- **Format**: MP4 recommended for best compatibility

### Included Sample Videos
- **File Size**: 39.7 KB each (placeholder size)
- **Location**: `public/videos/`
- **Files**:
  - react_lesson_1.mp4: React Component Basics
  - react_lesson_2.mp4: React State and Props
  - css_lesson_1.mp4: CSS Selectors & Layout
  - css_lesson_2.mp4: CSS Advanced Animations
  - js_lesson_1.mp4: JavaScript Variables
  - js_lesson_2.mp4: JavaScript Functions

### Optimizations
- Local Storage operations are abstracted into utility functions
- Progress is saved asynchronously every 5 seconds (not on every frame)
- Video player uses HTML5 `<video>` element for optimal performance
- Zustand for efficient state management
- CSS is structured for fast rendering

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Uses standard HTML5 video API
- LocalStorage support required
- ES6+ JavaScript support required

## Troubleshooting

### Videos not loading
- Ensure video files are placed in `public/videos/`
- Check browser console for CORS errors
- Verify video file format is MP4

### Progress not saving
- Check browser's Local Storage quota
- Verify Local Storage is not disabled
- Check browser console for errors

### Docker issues
- Ensure Docker and Docker Compose are installed and running
- Check port 3000 is not in use: `netstat -an | findstr :3000`
- View container logs: `docker-compose logs -f`

## Browser DevTools Testing

### Inspect Local Storage
```javascript
// In browser console

// View progress
localStorage.getItem('progress-1-101')

// View notes
JSON.parse(localStorage.getItem('notes-1-102'))

// Clear all data
localStorage.clear()

// View specific key
localStorage.getItem('progress-1-101')
```

## Running the Application

### Three Ways to Run

#### 1. Local Development Server (Recommended for Development)
```bash
npm run dev
```
- **Access**: http://localhost:5173
- **Features**: Hot Module Reloading (HMR), Fast refresh, Development tools
- **Best for**: Development and debugging
- **Performance**: Slower than production but instant code updates

#### 2. Local Production Build
```bash
npm run build
npm run preview
```
- **Access**: http://localhost:4173
- **Features**: Production-optimized, Fully bundled
- **Best for**: Testing production build locally
- **Performance**: Fast, similar to Docker deployment

#### 3. Docker Container (Recommended for Production)
```bash
docker-compose up -d
```
- **Access**: http://localhost:8000
- **Features**: Containerized, Isolated environment, Production-ready
- **Best for**: Production deployment, Consistent environments
- **Performance**: Optimized, production-grade

### Running Multiple Instances Simultaneously

You can run all three simultaneously since they use different ports:

```bash
# Terminal 1: Development
npm run dev
# http://localhost:5173

# Terminal 2: Production preview (in another terminal)
npm run build && npm run preview
# http://localhost:4173

# Terminal 3: Docker (in another terminal)
docker-compose up
# http://localhost:8000
```

## Version History

- **v1.0.0** (January 31, 2026): Initial release
  - Course catalog with search
  - Video player with progress tracking
  - Timestamped notes
  - Certificate generation
  - Full Docker support
  - Responsive design

---

**Last Updated**: January 31, 2026

**Built with**: React 19, Vite, Zustand, jsPDF, React Router DOM

