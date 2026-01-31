from PIL import Image, ImageDraw, ImageFont
import os

# Create images directory
images_dir = 'public/images'
os.makedirs(images_dir, exist_ok=True)

# Course data with professional colors
courses = [
    {
        'name': 'react-course.jpg',
        'title': 'REACT',
        'bg': (17, 24, 39),  # Dark navy
        'accent': (97, 218, 251),  # React cyan
        'sub': 'Build Interactive UIs'
    },
    {
        'name': 'css-course.jpg',
        'title': 'CSS',
        'bg': (20, 20, 40),  # Dark purple-blue
        'accent': (236, 72, 153),  # Pink
        'sub': 'Master Web Styling'
    },
    {
        'name': 'javascript-course.jpg',
        'title': 'JAVASCRIPT',
        'bg': (30, 30, 30),  # Dark gray
        'accent': (247, 223, 30),  # Yellow
        'sub': 'Learn Programming'
    }
]

for course in courses:
    # Create 1200x800 image
    img = Image.new('RGB', (1200, 800), color=course['bg'])
    draw = ImageDraw.Draw(img)
    
    # Load fonts
    try:
        title_font = ImageFont.truetype('arial.ttf', 120)
        subtitle_font = ImageFont.truetype('arial.ttf', 40)
    except:
        title_font = ImageFont.load_default()
        subtitle_font = ImageFont.load_default()
    
    # Draw gradient background effect
    for i in range(0, 800, 50):
        alpha = i / 800
        color = tuple(
            int(course['bg'][j] + (course['accent'][j] - course['bg'][j]) * alpha * 0.3)
            for j in range(3)
        )
        draw.rectangle([(0, i), (1200, i+50)], fill=color)
    
    # Draw accent circle in top right
    draw.ellipse([(850, 0), (1150, 300)], fill=course['accent'])
    
    # Draw title
    title_bbox = draw.textbbox((0, 0), course['title'], font=title_font)
    title_width = title_bbox[2] - title_bbox[0]
    title_x = (1200 - title_width) // 2
    draw.text((title_x, 250), course['title'], fill=course['accent'], font=title_font)
    
    # Draw subtitle
    subtitle_bbox = draw.textbbox((0, 0), course['sub'], font=subtitle_font)
    subtitle_width = subtitle_bbox[2] - subtitle_bbox[0]
    subtitle_x = (1200 - subtitle_width) // 2
    draw.text((subtitle_x, 450), course['sub'], fill=(200, 200, 200), font=subtitle_font)
    
    # Draw decorative line
    draw.rectangle([(150, 350), (1050, 355)], fill=course['accent'])
    
    # Save image
    img_path = os.path.join(images_dir, course['name'])
    img.save(img_path, 'JPEG', quality=95)
    print(f'✓ Created: {course["name"]}')

print('\n✅ All 3 course images created successfully!')
print(f'📂 Location: {images_dir}')
