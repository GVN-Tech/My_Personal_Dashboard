# Glassmorphism Personal Dashboard

A stunning personal dashboard built with Next.js featuring beautiful glassmorphism design effects, real-time weather data, and interactive productivity tools.

## ✨ Features

### 🎨 Visual Design
- **Glassmorphism Effects**: Frosted glass cards with backdrop blur and transparency
- **Animated Gradient Background**: Dynamic color transitions with floating orbs
- **Adaptive Text Colors**: Text that smoothly transitions with background animations
- **Smooth Hover Animations**: Delightful micro-interactions on all interactive elements
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### 🚀 Functionality
- **Profile Card**: Personalized profile with image, name, and bio
- **Real-time Clock**: Live updating time and date display
- **Weather Widget**: Automatic location detection with current weather conditions
- **Interactive To-Do List**: Add, complete, and delete tasks with localStorage persistence
- **Quick Links**: Easy access to frequently used applications and services

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Geolocation API** - Automatic location detection
- **Weather API** - Real-time weather data
- **localStorage** - Client-side data persistence

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd glassmorphism-dashboard
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Usage

### Weather Widget
- Automatically detects your location on first visit
- Displays current temperature, weather conditions, and location
- Falls back to IP-based location if geolocation is denied

### To-Do List
- Click "Add Task" to create new tasks
- Check the checkbox to mark tasks as completed
- Click the delete button (×) to remove tasks
- All tasks are automatically saved to localStorage

### Customization
- Update your profile information in `app/page.tsx`
- Modify quick links in the Quick Links section
- Customize colors and animations in the component styles

## 🎨 Design Features

### Glassmorphism Effects
- `backdrop-filter: blur(20px)` for frosted glass effect
- Semi-transparent backgrounds with subtle borders
- Soft shadows and glowing hover effects
- Rounded corners and smooth transitions

### Color Palette
- Deep indigos and teals for sophistication
- Warm accent colors for energy
- Dynamic text colors that adapt to background
- No harsh whites - premium color selection

### Animations
- Floating background orbs with CSS animations
- Smooth hover transitions on all cards
- Staggered loading animations
- Color-shifting gradient backgrounds

## 📱 Responsive Design

- **Mobile**: Single column layout with optimized spacing
- **Tablet**: Two-column grid with adjusted card sizes
- **Desktop**: Three-column layout with full feature set

## 🔧 Configuration

### Weather API
The dashboard uses a free weather service. For production use, consider:
- Adding your own weather API key
- Implementing error handling for API limits
- Adding more detailed weather information

### Profile Customization
Update the profile section in `app/page.tsx`:
\`\`\`tsx
// Update profile information
<h2 className="text-2xl font-bold mb-2">Your Name</h2>
<p className="text-sm opacity-90">Your bio here</p>
\`\`\`

## 🌟 Features in Detail

### Real-time Clock
- Updates every second
- Shows current time and date
- Smooth transition animations

### Weather Integration
- Geolocation-based weather detection
- Real-time temperature and conditions
- Weather icons that match conditions
- Fallback location detection

### To-Do Management
- Add unlimited tasks
- Mark tasks as complete with visual feedback
- Delete unwanted tasks
- Persistent storage across sessions

## 🚀 Deployment

Deploy easily on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

Or deploy manually:
\`\`\`bash
npm run build
npm start
\`\`\`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Glassmorphism design inspiration from modern UI trends
- Weather data provided by free weather APIs
- Icons and visual elements optimized for accessibility

---

Built with ❤️ using Next.js and modern web technologies
