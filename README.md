# Network - Academic Social Platform

A modern academic social networking platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Academic Social Network**: Connect with researchers, share publications, and collaborate
- **Feed Management**: View and interact with posts from your network
- **People Explorer**: Discover and connect with researchers in your field
- **Article Explorer**: Browse and access academic publications
- **Real-time Chat**: Communicate with other researchers
- **Notification System**: Stay updated with network activity
- **Profile Management**: Comprehensive researcher profiles with publications and achievements
- **Settings & Privacy**: Customize your experience and privacy settings

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + Custom Components
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Build Tool**: Next.js built-in bundler

## 📁 Project Structure

```
network/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles and Tailwind imports
│   │   ├── layout.tsx           # Root layout component
│   │   └── page.tsx             # Main page component
│   ├── components/
│   │   ├── ui/                  # Reusable UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── select.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   └── dialog.tsx
│   │   ├── NetworkDashboard.tsx # Main dashboard component
│   │   ├── ProfilePage.tsx      # User profile page
│   │   ├── FeedManager.tsx      # Feed management
│   │   ├── PostCard.tsx         # Individual post component
│   │   ├── CreatePostDialog.tsx # Post creation dialog
│   │   ├── PeopleExplorer.tsx   # People discovery
│   │   ├── ArticleExplorer.tsx  # Article browsing
│   │   ├── ExplorePage.tsx      # Explore page
│   │   ├── ChatWindow.tsx       # Chat interface
│   │   ├── NotificationCenter.tsx # Notifications
│   │   ├── NetworkSettings.tsx  # Settings page
│   │   └── ActivityTracker.tsx  # Activity sidebar
│   └── lib/
│       └── utils.ts             # Utility functions
├── package.json                 # Dependencies and scripts
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── postcss.config.js           # PostCSS configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd network
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 UI Components

The project uses a custom UI component library built with:
- **Radix UI**: Accessible, unstyled components
- **Tailwind CSS**: Utility-first styling
- **class-variance-authority**: Component variants
- **clsx & tailwind-merge**: Class name utilities

### Key Components

- **Button**: Multiple variants (default, outline, ghost, etc.)
- **Card**: Content containers with header, content, and footer
- **Input**: Form inputs with focus states
- **Avatar**: User avatars with fallbacks
- **Badge**: Status indicators and tags
- **Tabs**: Tabbed interfaces
- **Dialog**: Modal dialogs
- **Select**: Dropdown selections
- **Dropdown Menu**: Context menus

## 🔧 Configuration

### Next.js Configuration
- App Router enabled
- Image optimization configured
- TypeScript support

### Tailwind CSS
- Custom color scheme
- Dark mode support
- Responsive design utilities

### TypeScript
- Strict mode enabled
- Path aliases configured
- Next.js types included

## 📱 Features Overview

### Dashboard
- Main navigation with tabs (Feed, People, Articles, Explore)
- Search functionality
- Notification center
- Settings access
- Activity tracking sidebar

### Feed Management
- Post filtering by category (Research, Discussion, Questions, Announcements)
- Search and sort functionality
- Post interactions (respect, comment, share)
- Pin and hide posts
- Create new posts

### Profile System
- Comprehensive researcher profiles
- Publication listings
- Collaboration networks
- Achievement tracking
- Contact information

### Chat System
- Real-time messaging interface
- User-to-user conversations
- Message history

### Notifications
- Connection requests
- New messages
- Publication updates
- Event reminders

## 🎯 Migration Notes

This project was migrated from a React.js codebase to Next.js 14 with the following changes:

1. **Removed React Router**: Replaced with Next.js App Router
2. **Added 'use client' directives**: For client-side components
3. **Updated imports**: Changed from relative paths to absolute paths with aliases
4. **Created UI component library**: Built comprehensive component system
5. **Added TypeScript**: Full type safety throughout the application
6. **Implemented proper folder structure**: Following Next.js best practices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.
