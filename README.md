# 🌍 World Clock Widget

A beautiful, real-time international time zone clock widget built with modern web technologies.

## ✨ Features

- 🏙️ **Multiple Cities**: Choose from Seoul, New York, London, and Tokyo
- ⏰ **Real-time Updates**: Displays current time with seconds precision
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices  
- 🎨 **Beautiful UI**: Clean card-based design with Tailwind CSS
- ✨ **Smooth Animations**: Powered by Framer Motion
- 🔧 **Type-safe**: Built with TypeScript

## 🚀 Live Demo

**[View Live Demo](https://world-clock-widget-6wkt965lg-kiri-lees-projects.vercel.app)**

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS  
- **Animations**: Framer Motion
- **Deployment**: Vercel

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 18+ 
- Yarn or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/world-clock-widget.git
cd world-clock-widget

# Install dependencies
yarn install
# or
npm install

# Run development server
yarn dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Build for Production

```bash
yarn build
yarn start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   └── WorldClock.tsx    # Clock widget component
└── types/
    └── index.ts          # Type definitions
```

## 🎨 Component Features

### WorldClock Component
- **City Selection**: Dropdown to choose timezone
- **Real-time Clock**: Updates every second
- **Date Display**: Shows current date in selected timezone  
- **Smooth Transitions**: Animated city changes
- **Responsive**: Adapts to all screen sizes

## 🌐 Supported Timezones

- 🇰🇷 **Seoul** (Asia/Seoul)
- 🇺🇸 **New York** (America/New_York) 
- 🇬🇧 **London** (Europe/London)
- 🇯🇵 **Tokyo** (Asia/Tokyo)

## 🚀 Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import project to Vercel
3. Deploy with zero configuration

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Animated with [Framer Motion](https://www.framer.com/motion/)
- Deployed on [Vercel](https://vercel.com/)

---

**🤖 Generated with [Claude Code](https://claude.ai/code)**
