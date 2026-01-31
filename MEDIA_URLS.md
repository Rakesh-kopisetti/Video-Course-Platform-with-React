# 🖼️ MEDIA URLS & RESOURCES

## 📹 VIDEO URLs (Public Paths)

All videos are stored in `public/videos/` directory and accessible via:

### React Course Videos
```
/videos/react_lesson_1.mp4    - Lesson: "Component Basics"
/videos/react_lesson_2.mp4    - Lesson: "State and Props"
```

### CSS Course Videos
```
/videos/css_lesson_1.mp4      - Lesson: "Flexbox Mastery"
/videos/css_lesson_2.mp4      - Lesson: "CSS Grid Layout"
```

### JavaScript Course Videos
```
/videos/js_lesson_1.mp4       - Lesson: "Variables and Data Types"
/videos/js_lesson_2.mp4       - Lesson: "Functions and Scope"
```

---

## 🖼️ IMAGE URLS (Public Paths)

All images are stored in `public/images/` directory and accessible via:

### Course Thumbnails
```
/images/react-thumb.png       - React course thumbnail
/images/css-thumb.png         - CSS course thumbnail
/images/js-thumb.png          - JavaScript course thumbnail
```

---

## 📂 ACTUAL FILE LOCATIONS

### In Repository
```
Video-Course-Platform/
├── public/
│   ├── videos/
│   │   ├── react_lesson_1.mp4
│   │   ├── react_lesson_2.mp4
│   │   ├── css_lesson_1.mp4
│   │   ├── css_lesson_2.mp4
│   │   ├── js_lesson_1.mp4
│   │   └── js_lesson_2.mp4
│   └── images/
│       ├── react-thumb.png
│       ├── css-thumb.png
│       └── js-thumb.png
```

---

## 🔗 FULL URLS BY ENVIRONMENT

### Local Development (http://localhost:5173)
```
Videos:
  http://localhost:5173/videos/react_lesson_1.mp4
  http://localhost:5173/videos/react_lesson_2.mp4
  http://localhost:5173/videos/css_lesson_1.mp4
  http://localhost:5173/videos/css_lesson_2.mp4
  http://localhost:5173/videos/js_lesson_1.mp4
  http://localhost:5173/videos/js_lesson_2.mp4

Images:
  http://localhost:5173/images/react-thumb.png
  http://localhost:5173/images/css-thumb.png
  http://localhost:5173/images/js-thumb.png
```

### Docker Production (http://localhost:3000)
```
Videos:
  http://localhost:3000/videos/react_lesson_1.mp4
  http://localhost:3000/videos/react_lesson_2.mp4
  http://localhost:3000/videos/css_lesson_1.mp4
  http://localhost:3000/videos/css_lesson_2.mp4
  http://localhost:3000/videos/js_lesson_1.mp4
  http://localhost:3000/videos/js_lesson_2.mp4

Images:
  http://localhost:3000/images/react-thumb.png
  http://localhost:3000/images/css-thumb.png
  http://localhost:3000/images/js-thumb.png
```

### Production Deployment
```
Videos:
  https://yourdomain.com/videos/react_lesson_1.mp4
  https://yourdomain.com/videos/react_lesson_2.mp4
  https://yourdomain.com/videos/css_lesson_1.mp4
  https://yourdomain.com/videos/css_lesson_2.mp4
  https://yourdomain.com/videos/js_lesson_1.mp4
  https://yourdomain.com/videos/js_lesson_2.mp4

Images:
  https://yourdomain.com/images/react-thumb.png
  https://yourdomain.com/images/css-thumb.png
  https://yourdomain.com/images/js-thumb.png
```

---

## 📝 API ENDPOINTS (Static JSON)

### Course List
```
GET /api/courses.json

Response:
[
  {
    "id": 1,
    "title": "Introduction to React",
    "instructor": "Jane Doe",
    "thumbnail": "/images/react-thumb.png"
  },
  {
    "id": 2,
    "title": "Advanced CSS Techniques",
    "instructor": "John Smith",
    "thumbnail": "/images/css-thumb.png"
  },
  {
    "id": 3,
    "title": "JavaScript Fundamentals",
    "instructor": "Mike Johnson",
    "thumbnail": "/images/js-thumb.png"
  }
]
```

### Course Details
```
GET /api/course_1.json
GET /api/course_2.json
GET /api/course_3.json

Example Response (Course 1):
{
  "id": 1,
  "title": "Introduction to React",
  "description": "Learn the fundamentals of React to build modern web applications.",
  "instructor": "Jane Doe",
  "lessons": [
    {
      "id": 101,
      "title": "Component Basics",
      "duration": "8:45",
      "video_url": "/videos/react_lesson_1.mp4"
    },
    {
      "id": 102,
      "title": "State and Props",
      "duration": "12:30",
      "video_url": "/videos/react_lesson_2.mp4"
    }
  ]
}
```

---

## 🎥 MEDIA SPECIFICATIONS

### Video Files
```
Format: MP4 (MPEG-4)
Resolution: 320x240 (placeholder)
Codec: Video - H.264, Audio - AAC
Size: < 1MB each (placeholders)
Duration: Varies per lesson
Playback: HTML5 <video> element
```

### Image Files
```
Format: PNG
Resolution: Variable
Size: < 100KB each
Format: PNG with transparency
Location: public/images/
```

---

## 📥 HOW TO REPLACE MEDIA FILES

### Replace Videos
1. Replace files in `public/videos/` with your MP4 files
2. Keep the same filenames
3. Rebuild/restart the application
4. Videos will automatically load

### Replace Images
1. Replace files in `public/images/` with your PNG files
2. Keep the same filenames
3. Rebuild/restart the application
4. Images will automatically load

### Add New Media
1. Add files to appropriate directory
2. Update JSON files to reference new files
3. Update component imports if needed
4. Rebuild/restart

---

## 🎬 RECOMMENDED VIDEO SOURCES

### Free Stock Video Sites
- **Pexels Videos**: https://www.pexels.com/videos/
- **Pixabay Videos**: https://pixabay.com/videos/
- **Unsplash Videos**: https://unsplash.com/napi/videos/
- **Coverr**: https://coverr.co/
- **Life of Vids**: https://www.lifeofvids.com/

### Video Conversion
- **HandBrake**: https://handbrake.fr/
- **FFmpeg**: https://ffmpeg.org/
- **VidCoder**: https://www.vidcoder.com/

### Image Sources
- **Unsplash**: https://unsplash.com/
- **Pexels**: https://www.pexels.com/
- **Pixabay**: https://pixabay.com/
- **Freepik**: https://www.freepik.com/

---

## 🛠️ HOW TO GENERATE YOUR OWN VIDEOS

### Using FFmpeg
```bash
# Create a simple video from an image
ffmpeg -loop 1 -i image.jpg -c:v libx264 -t 10 -pix_fmt yuv420p output.mp4

# Create a video with color
ffmpeg -f lavfi -i color=c=blue:s=320x240:d=10 -f lavfi -i anullsrc=r=44100:cl=mono -pix_fmt yuv420p video.mp4

# Trim a video
ffmpeg -i input.mp4 -ss 00:00:10 -to 00:00:20 -c copy output.mp4
```

### Using HandBrake
1. Open source video file
2. Select MP4 container
3. Choose H.264 video codec
4. Set resolution to 320x240 (or keep original)
5. Export

---

## 📊 CURRENT MEDIA INVENTORY

### Videos (6 files)
- ✅ react_lesson_1.mp4 (placeholder)
- ✅ react_lesson_2.mp4 (placeholder)
- ✅ css_lesson_1.mp4 (placeholder)
- ✅ css_lesson_2.mp4 (placeholder)
- ✅ js_lesson_1.mp4 (placeholder)
- ✅ js_lesson_2.mp4 (placeholder)

### Images (3 files)
- ✅ react-thumb.png (placeholder)
- ✅ css-thumb.png (placeholder)
- ✅ js-thumb.png (placeholder)

---

## 🔄 SERVING MEDIA FILES

### Development
- Vite dev server serves from `public/` automatically
- Files accessible at `/` root path
- Hot reload supported

### Production (Docker)
- Files served by Express/serve package
- MIME types automatically detected
- Cache headers configured
- All static files accessible

### CDN Integration
```javascript
// Option 1: Update JSON files
"video_url": "https://cdn.example.com/videos/react_lesson_1.mp4"

// Option 2: Update component
const CDN_URL = 'https://cdn.example.com';
const videoUrl = `${CDN_URL}${lesson.video_url}`;
```

---

## 🎯 RECOMMENDED SPECIFICATIONS

### Video Files
- **Format**: MP4 (H.264 + AAC)
- **Resolution**: 720p or 1080p
- **Bitrate**: 1000-2000 kbps
- **Frame Rate**: 30 fps
- **Duration**: 5-15 minutes optimal
- **Size**: 50-200 MB per video

### Image Files
- **Format**: PNG or JPEG
- **Resolution**: 400x300 minimum (thumbnails)
- **Size**: 50-200 KB
- **Aspect Ratio**: 4:3 or 16:9

---

## 🔐 SECURITY CONSIDERATIONS

### When Serving Media
- ✅ Validate file types
- ✅ Check file sizes
- ✅ Use proper MIME types
- ✅ Consider bandwidth limits
- ✅ Add authentication if needed
- ✅ Implement rate limiting

### CORS Headers
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, HEAD, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

---

## 📈 PERFORMANCE TIPS

### Video Optimization
- Use hardware-accelerated encoding
- Choose appropriate resolution
- Optimize bitrate for streaming
- Use progressive encoding
- Consider adaptive bitrate streaming

### Image Optimization
- Compress PNG files (TinyPNG, OptiPNG)
- Use JPEG for photos
- Use WebP for modern browsers
- Implement responsive images
- Use image CDN

---

## 🚀 DEPLOYMENT CHECKLIST

- ✅ All video files present in `public/videos/`
- ✅ All image files present in `public/images/`
- ✅ Video paths correct in JSON files
- ✅ Image paths correct in JSON files
- ✅ Files copied to Docker container
- ✅ MIME types configured
- ✅ CORS headers set (if needed)
- ✅ Bandwidth monitoring enabled
- ✅ CDN configured (if using)
- ✅ Fallback images configured

---

## 📋 TROUBLESHOOTING

### Videos Not Playing
1. Check file exists in `public/videos/`
2. Verify correct path in JSON
3. Check browser console for errors
4. Test video file with: `curl -I /videos/react_lesson_1.mp4`
5. Check video format is MP4

### Images Not Loading
1. Check file exists in `public/images/`
2. Verify correct path in JSON
3. Check file permissions
4. Test with: `curl -I /images/react-thumb.png`
5. Check image format

### Slow Loading
1. Reduce video bitrate
2. Use video streaming (HLS/DASH)
3. Implement CDN
4. Add compression
5. Monitor bandwidth

---

## 📞 SUPPORT

For media-related issues:
1. Check file existence
2. Verify paths in JSON files
3. Check browser console
4. Test with curl
5. Check server logs

---

**Status**: ✅ ALL MEDIA FILES CONFIGURED
**Updated**: January 31, 2026
