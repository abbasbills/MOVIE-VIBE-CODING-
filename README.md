# 🎬 Movie Stacks

A modern, stylish, and interactive movie discovery web application built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

### 🎨 Beautiful UI Design
- **Modern Dark Theme** - Gradient backgrounds with vibrant neon accents (pink, purple, cyan)
- **Interactive Movie Cards** - Smooth hover animations with scale and shadow effects
- **Glassmorphism Effects** - Frosted glass aesthetic with backdrop blur
- **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices

### 🔍 Search & Filter Functionality
- **Smart Search** - Find movies by title or description in real-time
- **Genre Filter** - Filter movies by Action, Drama, Sci-Fi, Comedy, or Thriller
- **Dynamic Results** - Instant feedback with no results message

### 🎯 Interactive Features
- **Movie Cards** - Click any card to view detailed information
- **Hover Effects** - Play button overlay appears on hover
- **Modal Popup** - Full movie details with director, cast, and duration
- **Watch Button** - Interactive "Watch Now" functionality
- **Keyboard Navigation** - Press ESC to close modal

### 📊 Movie Information
Each movie includes:
- Movie poster image
- IMDb-style rating (out of 10)
- Release year and duration
- Genre classification
- Short description
- Director name
- Cast information

## 🚀 Quick Start

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or dependencies required

### How to Use

1. **Open the App**
   - Double-click `index.html` to open in your default browser
   - Or right-click and select "Open with" your preferred browser

2. **Browse Movies**
   - Scroll through the grid of movie cards
   - Hover over cards to see the play button animation

3. **Search for Movies**
   - Type in the search bar at the top
   - Press Enter or click the search button
   - Results update in real-time

4. **Filter by Genre**
   - Use the genre dropdown menu
   - Select a specific genre to filter results
   - Combine with search for refined results

5. **View Movie Details**
   - Click on any movie card to open the detailed modal
   - Read full description, director, and cast information
   - Click "Watch Now" to play the movie

6. **Close Modal**
   - Click the X button
   - Click outside the modal
   - Press the ESC key

## 📁 File Structure

```
Movie Stacks/
├── index.html          # Main HTML file with structure
├── styles.css          # Complete styling and animations
├── script.js           # JavaScript functionality and data
└── README.md          # Documentation (this file)
```

## 🎬 Movie Database

The app comes pre-loaded with 15 popular blockbuster films including:
- Inception
- The Shawshank Redemption
- The Dark Knight
- Interstellar
- Pulp Fiction
- Forrest Gump
- The Matrix
- Goodfellas
- Avatar
- The Shining
- Parasite
- Joker
- The Lion King
- Mad Max Fury Road
- The Grand Budapest Hotel

## 🎨 Color Scheme

- **Primary Color**: `#ff006e` (Vibrant Pink)
- **Secondary Color**: `#8338ec` (Purple)
- **Accent Color**: `#00d9ff` (Cyan)
- **Dark Background**: `#0a0e27` (Deep Blue-Black)
- **Card Background**: `#1a1f3a` (Dark Slate)

## 💻 Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with:
  - CSS Grid for responsive layout
  - Flexbox for component alignment
  - CSS Animations and Transitions
  - Gradient backgrounds
  - Backdrop filters (glassmorphism)
- **JavaScript (ES6+)** - Interactive functionality with:
  - DOM manipulation
  - Event handling
  - Array filtering and mapping
  - Modal management

## 🌐 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (3-4 columns)
- **Tablet**: 768px - 1199px (2-3 columns)
- **Mobile**: < 768px (1-2 columns)

## 🔧 Customization

### Adding New Movies
Edit `script.js` and add movies to the `moviesData` array:

```javascript
{
    id: 16,
    title: "Your Movie Title",
    genre: "Genre Name",
    rating: 8.5,
    year: 2024,
    image: "image-url",
    description: "Movie description",
    director: "Director Name",
    cast: "Actor 1, Actor 2, Actor 3",
    duration: "140 min"
}
```

### Changing Colors
Edit the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #ff006e;
    --secondary-color: #8338ec;
    --accent: #00d9ff;
    /* ... etc */
}
```

## 📝 Features Demo

### Search Demo
- Type "Dark Knight" in the search bar
- Results filter instantly

### Genre Filter Demo
- Select "Sci-Fi" from the dropdown
- View only science fiction movies

### Movie Details
- Click any movie card
- Beautiful modal opens with smooth animation
- All details displayed with professional styling

## 🎯 Future Enhancements

Potential features for future versions:
- IMDb API integration for real movie data
- User ratings and reviews
- Watch list / Favorites functionality
- Dark/Light theme toggle
- Multiple sorting options (rating, year, title)
- Movie recommendations based on genre
- Trailer integration with video player

## 📄 License

This project is free to use and modify for personal and commercial projects.

## 👨‍💻 Developer Notes

### Performance Optimizations
- No external library dependencies (vanilla JS)
- Efficient DOM manipulation
- CSS animations use GPU acceleration
- Image lazy loading ready

### Accessibility
- Semantic HTML structure
- Keyboard navigation support (ESC to close)
- Color contrast ratios meet accessibility standards
- Focus states for interactive elements

## 🤝 Support

For questions, suggestions, or improvements, feel free to modify and enhance the code!

---

**Made with ❤️ for movie lovers by a passionate designer**

*Movie Stacks v1.0 - 2026*
