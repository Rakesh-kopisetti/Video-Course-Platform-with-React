# 📸 Adding Images & Videos - Complete Guide

## 📁 Current Media Status

### ✅ Videos (Already Present)
```
public/videos/
├── react_lesson_1.mp4 ✓
├── react_lesson_2.mp4 ✓
├── css_lesson_1.mp4 ✓
├── css_lesson_2.mp4 ✓
├── js_lesson_1.mp4 ✓
└── js_lesson_2.mp4 ✓
```

### ❌ Images (Empty - Need to Add)
```
public/images/
├── react-course.jpg (NEEDED)
├── css-course.jpg (NEEDED)
└── javascript-course.jpg (NEEDED)
```

---

## 🎯 Step-by-Step Guide

### **STEP 1: Adding Course Thumbnail Images**

#### **Where They Go:**
- Location: `public/images/`
- Files needed: 3 course thumbnails

#### **How to Add:**

**Option A: Using Existing Images**
1. Find 3 images on your computer (JPG, PNG format recommended)
2. Copy them to: `C:\Users\RAKESH\Downloads\GPP\Video-Course-Platform\public\images\`
3. Rename them:
   - `react-course.jpg` (for React course)
   - `css-course.jpg` (for CSS course)
   - `javascript-course.jpg` (for JavaScript course)

**Option B: Download Free Images**
1. Go to **Unsplash.com**, **Pexels.com**, or **Pixabay.com**
2. Search for:
   - "react programming" → Save as `react-course.jpg`
   - "css design web" → Save as `css-course.jpg`
   - "javascript coding" → Save as `javascript-course.jpg`
3. Save to: `public/images/`

**Option C: Generate Images Online**
1. Use **Canva.com** (free tier available)
2. Create 3 course thumbnails (1200x800px recommended)
3. Export as JPG
4. Save to: `public/images/`

#### **Image Requirements:**
- **Format**: JPG, PNG, or WebP
- **Size**: ~1200x800px (landscape)
- **File Size**: Keep under 500KB each for performance
- **Aspect Ratio**: 3:2 or 16:10 works best

---

### **STEP 2: Adding Course Videos**

Your videos are already in place! ✅

**Current Setup:**
- `public/videos/react_lesson_1.mp4` - Lesson 1 of React course
- `public/videos/react_lesson_2.mp4` - Lesson 2 of React course
- `public/videos/css_lesson_1.mp4` - Lesson 1 of CSS course
- `public/videos/css_lesson_2.mp4` - Lesson 2 of CSS course
- `public/videos/js_lesson_1.mp4` - Lesson 1 of JavaScript course
- `public/videos/js_lesson_2.mp4` - Lesson 2 of JavaScript course

#### **If You Want to Replace Videos:**

1. Locate new video files on your computer
2. Replace files in: `C:\Users\RAKESH\Downloads\GPP\Video-Course-Platform\public\videos\`
3. Keep the same filenames (important!)
4. Refresh browser at http://localhost:5173

#### **Video Requirements:**
- **Format**: MP4 (H.264 codec recommended)
- **File Size**: 50-500MB per video
- **Resolution**: 720p or 1080p
- **Duration**: 5-60 minutes per lesson
- **Aspect Ratio**: 16:9 (widescreen)

#### **How to Get Videos:**
- **Record Your Own**: Use OBS Studio (free), Camtasia, or ScreenFlow
- **Download**: Pexels Videos, Pixabay Videos (free stock videos)
- **Convert**: Use FFmpeg or HandBrake to convert to MP4

---

## 🖼️ Where Images Are Used in App

### **1. Course Catalog Page** (Displayed as thumbnails)
- **File**: `src/pages/Catalog.jsx`
- **Usage**: Shows 3 course cards with images
- **Image Files Used**:
  - `react-course.jpg` → React course thumbnail
  - `css-course.jpg` → CSS course thumbnail
  - `javascript-course.jpg` → JavaScript course thumbnail

**How it works:**
```jsx
// Automatically loads from public/api/courses.json
// Image src: public/images/{course-id}.jpg
```

### **2. Course Detail Page**
- **File**: `src/pages/CourseDetail.jsx`
- **Usage**: Displays same course image at the top
- **Loaded from**: Course data in `public/api/courses.json`

---

## 📊 Where Videos Are Used in App

### **1. Video Player Page**
- **File**: `src/pages/VideoPlayer.jsx`
- **Usage**: Plays video for selected lesson
- **Video Files**:
  - Lesson 1 videos: `{course}_lesson_1.mp4`
  - Lesson 2 videos: `{course}_lesson_2.mp4`

**Video Mapping:**
```
React Course:
  - Lesson 101 → react_lesson_1.mp4
  - Lesson 102 → react_lesson_2.mp4

CSS Course:
  - Lesson 201 → css_lesson_1.mp4
  - Lesson 202 → css_lesson_2.mp4

JavaScript Course:
  - Lesson 301 → js_lesson_1.mp4
  - Lesson 302 → js_lesson_2.mp4
```

---

## 🔧 Configuration Files to Check

### **Course Data**: `public/api/courses.json`
```json
{
  "id": "1",
  "title": "React Basics",
  "instructor": "John Doe",
  "thumbnail": "react-course.jpg",
  "description": "Learn React fundamentals..."
}
```

### **Lesson Data**: `public/api/course_1.json`
```json
{
  "courseId": "1",
  "lessons": [
    {
      "id": "101",
      "title": "Introduction to React",
      "duration": 3600,
      "video": "react_lesson_1.mp4"
    }
  ]
}
```

---

## ✨ Quick Checklist

### **Before You Start:**
- [ ] Have 3 course images ready (JPG/PNG format)
- [ ] Videos are already in place ✓
- [ ] Know which image goes to which course

### **Steps to Add Images:**

**1. Prepare Images**
```
Size: ~1200x800px
Format: JPG recommended
Name them:
  - react-course.jpg
  - css-course.jpg
  - javascript-course.jpg
```

**2. Add to Folder**
```
Copy files to: public/images/
```

**3. Verify in Browser**
```
- Open http://localhost:5173
- Go to Course Catalog
- Check if thumbnails appear
```

**4. Test All Pages**
```
- ✓ Catalog page shows thumbnails
- ✓ Course detail page shows image
- ✓ Video player works
```

---

## 🎬 Video Naming Convention

**IMPORTANT:** Keep these exact filenames:

```
React Course Videos:
  react_lesson_1.mp4   (Currently exists ✓)
  react_lesson_2.mp4   (Currently exists ✓)

CSS Course Videos:
  css_lesson_1.mp4     (Currently exists ✓)
  css_lesson_2.mp4     (Currently exists ✓)

JavaScript Course Videos:
  js_lesson_1.mp4      (Currently exists ✓)
  js_lesson_2.mp4      (Currently exists ✓)
```

**Do NOT rename** - the app references these exact filenames!

---

## 📲 Image Naming Convention

**Required for Catalog:**

```
public/images/react-course.jpg      → React course thumbnail
public/images/css-course.jpg        → CSS course thumbnail
public/images/javascript-course.jpg → JavaScript course thumbnail
```

---

## 🔍 Testing Images After Adding

### **Step 1: Add Images to Folder**
Copy images to: `C:\Users\RAKESH\Downloads\GPP\Video-Course-Platform\public\images\`

### **Step 2: Refresh Browser**
- Go to: http://localhost:5173
- Press: `Ctrl + Shift + R` (hard refresh)

### **Step 3: Check Catalog Page**
- Should see 3 course cards
- Each should have your image as thumbnail

### **Step 4: Check Course Detail Page**
- Click any course
- Image should appear at top of course detail

### **Step 5: Check Video Player**
- Click "Watch Lesson" button
- Video should play
- Notes feature should work
- Progress should save

---

## 🎨 Image Optimization Tips

### **Reduce File Size:**
1. **Online**: Use **TinyPNG.com** or **Compress.com**
2. **Desktop**: Use **ImageMagick** or **Python PIL**

### **Optimal Settings:**
- Resolution: 1200x800px
- Quality: 75-85% JPG
- File size: 100-300KB each
- Format: JPG for photos, PNG for graphics

### **How to Resize:**
**Using Online Tools:**
1. Go to **Pixlr.com** or **Photoscape**
2. Open image
3. Resize to 1200x800px
4. Export as JPG (quality: 80%)

---

## 📝 Manual Update (If Needed)

### **Update Course Data Manually:**

Edit: `public/api/courses.json`

```json
{
  "courses": [
    {
      "id": "1",
      "title": "React Basics",
      "instructor": "Expert Instructor",
      "thumbnail": "react-course.jpg"
    },
    {
      "id": "2",
      "title": "CSS Mastery",
      "instructor": "Design Expert",
      "thumbnail": "css-course.jpg"
    },
    {
      "id": "3",
      "title": "JavaScript Pro",
      "instructor": "JS Expert",
      "thumbnail": "javascript-course.jpg"
    }
  ]
}
```

---

## 🚀 Complete Workflow

### **Add Images in 5 Minutes:**

1. **Download 3 images** (2 min)
   - From Unsplash, Pexels, or your computer
   - Make sure they're ~1200x800px

2. **Rename files** (1 min)
   - `react-course.jpg`
   - `css-course.jpg`
   - `javascript-course.jpg`

3. **Copy to folder** (1 min)
   - Destination: `public/images/`

4. **Refresh browser** (30 sec)
   - http://localhost:5173
   - Press Ctrl+Shift+R

5. **Verify appearance** (30 sec)
   - Check catalog page
   - Check course detail page

---

## ❓ Troubleshooting

### **Images Not Showing?**

**Problem**: Images don't appear on catalog page

**Solution**:
1. Check filename spelling (case-sensitive)
2. Verify image is in `public/images/` folder
3. Hard refresh browser: `Ctrl+Shift+R`
4. Check browser console for errors: `F12`

### **Videos Not Playing?**

**Problem**: Videos don't play in video player

**Solution**:
1. Check video filename matches configuration
2. Verify video is in `public/videos/` folder
3. Check video format (should be MP4)
4. Try different browser if one doesn't work

### **Images Blurry?**

**Problem**: Thumbnails look low quality

**Solution**:
1. Use higher resolution images (1200x800px+)
2. Use JPG format with 80%+ quality
3. Avoid extreme compression

---

## 📦 File Structure After Adding Images

```
Video-Course-Platform/
├── public/
│   ├── images/
│   │   ├── react-course.jpg       ← ADD THIS
│   │   ├── css-course.jpg         ← ADD THIS
│   │   ├── javascript-course.jpg  ← ADD THIS
│   └── videos/
│       ├── react_lesson_1.mp4     ✓ (exists)
│       ├── react_lesson_2.mp4     ✓ (exists)
│       ├── css_lesson_1.mp4       ✓ (exists)
│       ├── css_lesson_2.mp4       ✓ (exists)
│       ├── js_lesson_1.mp4        ✓ (exists)
│       └── js_lesson_2.mp4        ✓ (exists)
├── src/
└── ...
```

---

## ✅ Summary

### **What to Do:**

1. **For Images:**
   - Find/download 3 course images
   - Resize to ~1200x800px (optional but recommended)
   - Rename: `react-course.jpg`, `css-course.jpg`, `javascript-course.jpg`
   - Copy to: `public/images/`
   - Refresh browser

2. **For Videos:**
   - Already in place! ✓
   - No action needed
   - Videos are automatically used

3. **Test:**
   - Open http://localhost:5173
   - Verify images appear on catalog
   - Click course and watch lesson

---

## 🎓 Ready to Add Images?

Start with **Step 1: Adding Images** above and follow the checklist!

Need help? Check the **Troubleshooting** section.

**Good to Go!** 🚀

---

**Last Updated**: January 31, 2026
**Project**: Video Course Platform
**Status**: Ready for Media
