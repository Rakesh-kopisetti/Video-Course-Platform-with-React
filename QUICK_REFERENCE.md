# QUICK REFERENCE GUIDE

## 🚀 Quick Start Commands

### Development
```bash
cd c:\Users\RAKESH\Downloads\GPP\Video-Course-Platform
npm install
npm run dev
# Opens at http://localhost:5173
```

### Production Build
```bash
npm run build
npm run preview
# Opens at http://localhost:4173
```

### Docker
```bash
docker-compose up --build
# Opens at http://localhost:3000
```

---

## 🌐 Application URLs

### Local Development
- **Main App**: http://localhost:5173
- **Catalog**: http://localhost:5173/
- **Course Detail**: http://localhost:5173/courses/1
- **Video Player**: http://localhost:5173/courses/1/lessons/101

### Docker Production
- **Main App**: http://localhost:3000
- **Catalog**: http://localhost:3000/
- **Course Detail**: http://localhost:3000/courses/1
- **Video Player**: http://localhost:3000/courses/1/lessons/101

---

## 📋 Test IDs for Automated Testing

```javascript
// Catalog Page
document.querySelector('[data-testid="catalog-page"]')
document.querySelector('[data-testid="search-input"]')
document.querySelector('[data-testid="course-card-1"]')
document.querySelector('[data-testid="course-card-2"]')
document.querySelector('[data-testid="course-card-3"]')

// Course Detail Page
document.querySelector('[data-testid="course-detail-page"]')
document.querySelector('[data-testid="course-title"]')
document.querySelector('[data-testid="lesson-link-101"]')
document.querySelector('[data-testid="lesson-link-102"]')
document.querySelector('[data-testid="generate-certificate-button"]')

// Video Player Page
document.querySelector('[data-testid="video-player-page"]')
document.querySelector('[data-testid="video-player-container"]')
document.querySelector('[data-testid="current-lesson-item"]')
document.querySelector('[data-testid="note-input"]')
document.querySelector('[data-testid="add-note-button"]')
document.querySelector('[data-testid="notes-list"]')
```

---

## 🔧 Window Functions for Testing

```javascript
// Video Player Controls
window.videoPlayer.togglePlay()          // Play/Pause
window.videoPlayer.toggleMute()          // Mute/Unmute
window.videoPlayer.isPlaying()           // Boolean
window.videoPlayer.isMuted()             // Boolean

// Progress
window.getInitialPlaybackTime()          // Get resume time

// Certificate
window.generateCertificate("Title", "Name")  // Generate PDF
```

---

## 💾 LocalStorage Keys

```javascript
// View all data
Object.keys(localStorage)

// Progress (e.g., Course 1, Lesson 101)
localStorage.getItem('progress-1-101')       // "45"
localStorage.getItem('progress-1-102')       // "30"

// Notes (e.g., Course 1, Lesson 102)
localStorage.getItem('notes-1-102')          // '[{"time":45,"text":"Note"}]'

// Certificate
localStorage.getItem('certificate-1')       // '{"studentName":"Test User"...}'

// Clear all
localStorage.clear()

// Clear specific
localStorage.removeItem('progress-1-101')
localStorage.removeItem('notes-1-102')
```

---

## 🧪 Test Scenarios

### Scenario 1: Browse and Search
1. Open http://localhost:3000
2. See 3 courses
3. Type "React" in search → Only React course visible
4. Clear search → All 3 courses visible

### Scenario 2: Watch Video
1. Click on "Introduction to React" course
2. Click on "Component Basics" lesson
3. Video player loads
4. Play for 10 seconds
5. Check: `localStorage.getItem('progress-1-101')` → Shows ~10

### Scenario 3: Resume Playback
1. Watch lesson for 30 seconds
2. Navigate away: Back to catalog
3. Return to same lesson
4. Video starts at 30 seconds mark
5. Check: `window.getInitialPlaybackTime()` → Returns 30

### Scenario 4: Add Notes
1. In video player, click at 45-second mark
2. Type "Important concept"
3. Click "Add Note"
4. Check: `localStorage.getItem('notes-1-102')` → Contains note

### Scenario 5: Keyboard Controls
1. In video player
2. Press Space → Video plays/pauses
3. Press M → Video mutes/unmutes
4. Check: `window.videoPlayer.isPlaying()` returns correct value

### Scenario 6: Certificate Generation
1. Set progress for both lessons to 59 seconds:
   ```javascript
   localStorage.setItem('progress-1-101', '59');
   localStorage.setItem('progress-1-102', '59');
   ```
2. Go to course detail page
3. Progress shows 100%
4. Certificate button appears
5. Click button or call: `window.generateCertificate("Introduction to React", "Test User")`
6. PDF downloads

---

## 📊 Mock Data

### Courses Available

**Course 1**: Introduction to React
- Instructor: Jane Doe
- Lessons:
  - 101: Component Basics (8:45)
  - 102: State and Props (12:30)

**Course 2**: Advanced CSS Techniques
- Instructor: John Smith
- Lessons:
  - 201: Flexbox Mastery (15:20)
  - 202: CSS Grid Layout (18:00)

**Course 3**: JavaScript Fundamentals
- Instructor: Mike Johnson
- Lessons:
  - 301: Variables and Data Types (10:15)
  - 302: Functions and Scope (14:45)

---

## 🐛 Debugging Tips

### Check Video Loading
```javascript
document.querySelector('video').src
document.querySelector('video').currentTime
document.querySelector('video').duration
```

### Check Progress
```javascript
// Get all progress entries
Object.keys(localStorage)
  .filter(k => k.startsWith('progress'))
  .map(k => `${k}: ${localStorage.getItem(k)}`)
```

### Check Notes
```javascript
// View all notes
Object.keys(localStorage)
  .filter(k => k.startsWith('notes'))
  .map(k => `${k}: ${JSON.parse(localStorage.getItem(k))}`)
```

### Check Player State
```javascript
window.videoPlayer.isPlaying()
window.videoPlayer.isMuted()
window.getInitialPlaybackTime()
```

---

## 📱 Browser DevTools

### Network Tab
- Monitor API calls to `/api/courses.json`
- Monitor video file requests
- Check response times

### Storage Tab
- View LocalStorage data
- Monitor size usage
- Clear individual entries

### Console Tab
- Call window functions
- Access localStorage
- Check for JavaScript errors

---

## 🔄 API Endpoints (Static Files)

```
/api/courses.json
→ Returns list of all courses

/api/course_1.json
→ Returns React course details

/api/course_2.json
→ Returns CSS course details

/api/course_3.json
→ Returns JavaScript course details

/videos/react_lesson_1.mp4
→ React lesson video

/images/react-thumb.png
→ React course thumbnail
```

---

## ⚙️ Configuration Files

### .env.example
```
VITE_PORT=3000
VITE_API_URL=http://localhost:3000
VITE_ENV=development
PORT=3000
```

### Dockerfile
- Base: Node 18-Alpine
- Multi-stage build
- Production-optimized

### docker-compose.yml
- One service: app
- Port: 3000
- Health check enabled

---

## 📚 Documentation Files

- [README.md](README.md) - Full documentation
- [GETTING_STARTED.md](GETTING_STARTED.md) - Quick start guide
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment instructions
- [VERIFICATION.md](VERIFICATION.md) - Requirements checklist

---

## 🆘 Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run preview          # Preview build

# Docker
docker-compose up                    # Start
docker-compose up --build            # Rebuild & start
docker-compose down                  # Stop
docker-compose logs -f               # View logs
docker ps                            # List containers

# Testing
npm install              # Install dependencies
npm run lint             # Run linter

# Clean
docker-compose down -v   # Remove everything
npm cache clean --force  # Clear npm cache
```

---

## 📞 Support

**For issues**:
1. Check [GETTING_STARTED.md](GETTING_STARTED.md)
2. Review browser console
3. Check Docker logs: `docker-compose logs`
4. Verify LocalStorage: `localStorage`
5. Test window functions: `window.videoPlayer`

---

**Status**: ✅ READY FOR USE
**Updated**: January 31, 2026
