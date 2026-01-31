# Video Course Platform - Getting Started Guide

## ✅ Project Completion Status

All features have been successfully implemented:

- ✅ React project initialized with Vite
- ✅ All dependencies installed (React Router, Zustand, React Player, jsPDF)
- ✅ Mock data created (courses.json, course_*.json)
- ✅ Placeholder images and videos created
- ✅ Routing structure implemented (3 main routes)
- ✅ Course Catalog page with search functionality
- ✅ Course Detail page with progress tracking
- ✅ Video Player page with controls
- ✅ Progress tracking to Local Storage
- ✅ Resume from last position feature
- ✅ Timestamped notes system
- ✅ Keyboard shortcuts (Space, M)
- ✅ Certificate generation (PDF)
- ✅ Dockerfile created
- ✅ docker-compose.yml created
- ✅ .env.example created
- ✅ Comprehensive README.md created
- ✅ All test IDs properly implemented

## 🚀 Quick Start

### Option 1: Local Development

1. **Install dependencies** (already done):
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```
   
   Open: http://localhost:5173

### Option 2: Production Build (Local)

1. **Build for production**:
   ```bash
   npm run build
   ```

2. **Preview the build**:
   ```bash
   npm run preview
   ```
   
   Open: http://localhost:4173

### Option 3: Docker (Recommended for Deployment)

#### Prerequisites:
- Docker Desktop must be running
- Windows users: Docker Desktop for Windows with WSL 2 backend

#### Steps:

1. **Start Docker Desktop**:
   - Windows: Open "Docker Desktop" application from Start Menu
   - Wait for it to fully initialize

2. **Build and run with Docker Compose**:
   ```bash
   docker-compose up --build
   ```
   
   Or on Windows PowerShell:
   ```powershell
   docker-compose up --build
   ```

3. **Access the application**:
   - Open: http://localhost:3000

4. **Stop the application**:
   ```bash
   docker-compose down
   ```

## 📋 Features Overview

### 1. Course Catalog Page (`/`)
- Browse all available courses
- Real-time search by course title
- Course cards with thumbnail, title, instructor
- Click to view course details

**Test IDs**:
- `catalog-page` - Root element
- `search-input` - Search field
- `course-card-{id}` - Individual course cards

### 2. Course Detail Page (`/courses/:courseId`)
- Full course information
- List of lessons
- Overall completion percentage with progress bar
- Certificate download button (at 100% completion)
- Individual lesson progress indicators

**Test IDs**:
- `course-detail-page` - Root element
- `course-title` - Course title
- `lesson-link-{id}` - Lesson links
- `generate-certificate-button` - Certificate button

### 3. Video Player Page (`/courses/:courseId/lessons/:lessonId`)
- Full HTML5 video player with controls
- Automatic progress saving every 5 seconds
- Timestamped notes system
- Lesson sidebar with current lesson highlighted
- Keyboard controls (Space: play/pause, M: mute)

**Test IDs**:
- `video-player-page` - Root element
- `video-player-container` - Video player
- `current-lesson-item` - Current lesson in sidebar
- `note-input` - Note text input
- `add-note-button` - Add note button
- `notes-list` - Notes container

## 🗂️ File Structure

```
Video-Course-Platform/
├── public/
│   ├── api/
│   │   ├── courses.json          # All courses list
│   │   ├── course_1.json         # React course
│   │   ├── course_2.json         # CSS course
│   │   └── course_3.json         # JavaScript course
│   ├── images/
│   │   ├── react-thumb.png
│   │   ├── css-thumb.png
│   │   └── js-thumb.png
│   └── videos/
│       ├── react_lesson_1.mp4
│       ├── react_lesson_2.mp4
│       ├── css_lesson_1.mp4
│       ├── css_lesson_2.mp4
│       ├── js_lesson_1.mp4
│       └── js_lesson_2.mp4
├── src/
│   ├── pages/
│   │   ├── Catalog.jsx
│   │   ├── CourseDetail.jsx
│   │   └── VideoPlayer.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useVideoPlayer.js
│   ├── store/
│   │   └── courseStore.js        # Zustand store
│   ├── utils/
│   │   ├── localStorage.js
│   │   └── certificateGenerator.js
│   ├── styles/
│   │   ├── Catalog.css
│   │   ├── CourseDetail.css
│   │   └── VideoPlayer.css
│   ├── App.jsx                   # Main app with routing
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── package.json
├── README.md
└── vite.config.js
```

## 💾 Local Storage Data Structure

### Progress Data
```
Key: progress-{courseId}-{lessonId}
Value: Playback time in seconds (number)

Example:
localStorage.getItem('progress-1-101') → "45"
```

### Notes Data
```
Key: notes-{courseId}-{lessonId}
Value: JSON array of note objects

Example:
localStorage.getItem('notes-1-102') → '[{"time":45,"text":"Important concept"}]'
```

### Certificate Data
```
Key: certificate-{courseId}
Value: JSON object with completion info

Example:
localStorage.getItem('certificate-1') → '{"studentName":"Test User","timestamp":1706729400000}'
```

## 🧪 Testing & Verification

### Window Functions Available

```javascript
// Video player controls
window.videoPlayer.togglePlay()    // Play/pause
window.videoPlayer.toggleMute()    // Mute/unmute
window.videoPlayer.isPlaying()     // Check if playing (returns boolean)
window.videoPlayer.isMuted()       // Check if muted (returns boolean)

// Progress tracking
window.getInitialPlaybackTime()    // Get resume time (returns number in seconds)

// Certificate generation
window.generateCertificate(courseTitle, studentName) // Download PDF
```

### Testing in Browser Console

```javascript
// Check progress
localStorage.getItem('progress-1-101')

// View notes
JSON.parse(localStorage.getItem('notes-1-102'))

// Test keyboard shortcuts
window.videoPlayer.togglePlay()

// Clear all data
localStorage.clear()

// Check all localStorage keys
Object.keys(localStorage)
```

## 🎨 Customization

### Adding New Courses

1. Add to `public/api/courses.json`:
```json
{
  "id": 4,
  "title": "Your Course Title",
  "instructor": "Instructor Name",
  "thumbnail": "/images/course-thumb.png"
}
```

2. Create `public/api/course_4.json`:
```json
{
  "id": 4,
  "title": "Your Course Title",
  "description": "Description...",
  "instructor": "Instructor Name",
  "lessons": [
    {
      "id": 401,
      "title": "Lesson 1",
      "duration": "10:00",
      "video_url": "/videos/lesson_1.mp4"
    }
  ]
}
```

3. Add thumbnail to `public/images/`
4. Add video to `public/videos/`

### Modifying Colors

Edit the main CSS files:
- `src/styles/Catalog.css`
- `src/styles/CourseDetail.css`
- `src/styles/VideoPlayer.css`

Color scheme:
- Primary: `#4682b4` (Steel Blue)
- Success: `#28a745` (Green)
- Background: `#f5f5f5` (Light Gray)

## 🐛 Troubleshooting

### Local Development Issues

**Port 5173 already in use**:
```bash
# Kill process on port 5173 (Windows PowerShell)
Get-Process | Where-Object {$_.Port -eq 5173} | Stop-Process
```

**Videos not loading**:
- Ensure files are in `public/videos/`
- Check browser console for errors
- Verify correct video format (MP4)

**Local Storage not working**:
- Check browser's private/incognito mode
- Verify Local Storage is not disabled in browser
- Check browser's storage quota

### Docker Issues

**Docker Desktop not running**:
```bash
# Windows - Start Docker Desktop
"C:\Program Files\Docker\Docker\Docker Desktop.exe"
```

**Port 3000 already in use**:
```bash
# Windows PowerShell - Find process on port 3000
Get-NetTCPConnection -LocalPort 3000 | Stop-Process
```

**Build fails**:
```bash
# Clear Docker cache and rebuild
docker-compose down
docker system prune -a
docker-compose up --build
```

## 📦 Dependencies

- **react** (19.2.0) - UI framework
- **react-dom** (19.2.0) - React DOM rendering
- **react-router-dom** (Latest) - Routing
- **zustand** (Latest) - State management
- **react-player** (Latest) - Video player (flexible)
- **jspdf** (Latest) - PDF certificate generation
- **vite** (7.2.4) - Build tool

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

All modern browsers with ES6+ and LocalStorage support.

## 🔧 Environment Variables

All environment variables are optional for client-side development. For Docker deployment:

- `NODE_ENV=production` - Set to production in Docker
- `PORT=3000` - Application port

## 🚢 Deployment Checklist

- ✅ Dockerfile created and tested
- ✅ docker-compose.yml configured
- ✅ All assets in public directory
- ✅ Environment variables configured
- ✅ README.md complete
- ✅ .env.example provided
- ✅ No secrets in repository
- ✅ Build succeeds without errors
- ✅ All features tested

## 📞 Support

### Common Questions

**Q: How do I test the certificate feature?**
A: Watch a lesson until 95% progress (57+ seconds) to mark it complete. Complete all lessons in a course to reach 100%.

**Q: Can I add my own videos?**
A: Yes! Add MP4 files to `public/videos/` and update course JSON with the correct path.

**Q: How is data persisted?**
A: All data is stored in browser's LocalStorage. Data persists across browser sessions but is cleared if browser cache is cleared.

**Q: Can I export my data?**
A: Yes, from browser console: `JSON.stringify(localStorage)`

## 🎓 Learning Resources

The project demonstrates:
- React hooks and component composition
- React Router for SPA navigation
- Zustand for state management
- Custom hooks for reusable logic
- HTML5 Video API
- Browser LocalStorage API
- jsPDF for PDF generation
- Docker containerization
- Vite build optimization

---

**Project Status**: ✅ COMPLETE AND READY FOR DEPLOYMENT

**Last Updated**: January 31, 2026

For full documentation, see README.md
