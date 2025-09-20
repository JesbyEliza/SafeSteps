# SafeSteps - Child Safety & Protection System

**Developed by [Jesby Eliza Joseph](https://github.com/JesbyEliza/SafeSteps.git)**

A comprehensive child safety and protection application built with React, TypeScript, and modern web technologies. SafeSteps provides parents and caregivers with powerful tools to monitor, educate, and protect children in both digital and physical environments.

## 🛡️ About SafeSteps

SafeSteps is a complete child safety and protection platform designed to give parents peace of mind while ensuring children's safety in all aspects of their daily lives. The application combines real-time monitoring, educational content, incident reporting, and parental controls to create a comprehensive safety ecosystem.

### Key Features

- **🚨 Emergency Contacts** - Quick access to emergency contacts and procedures
- **📋 Safety Rules & Guidelines** - Interactive safety rules with progress tracking
- **📝 Incident Reporting** - Comprehensive incident reporting and management system
- **🎓 Safety Education** - Learning modules, videos, and interactive games
- **🔒 Parental Controls** - Complete monitoring and control system
- **📱 Real-time Monitoring** - Live updates and status tracking
- **📍 Location Safety** - Geofencing and safe zone monitoring
- **⏰ Screen Time Management** - Digital wellness and time controls
- **🎮 Interactive Learning** - Engaging educational content for children

## 🚀 Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: Tailwind CSS, Radix UI, Lucide React
- **State Management**: React Context API, React Query
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Icons**: Lucide React, React Icons
- **Build Tool**: Vite
- **Package Manager**: npm

## 📦 Installation & Setup

### Prerequisites

- Node.js (version 16 or higher)
- npm (version 8 or higher)
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/JesbyEliza/SafeSteps.git
cd SafeSteps
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Environment Setup

Create a `.env` file in the root directory:

```env
VITE_APP_NAME=SafeSteps
VITE_APP_VERSION=1.0.0
VITE_API_URL=http://localhost:3000/api
```

### Step 4: Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Step 5: Build for Production

```bash
npm run build
```

The production build will be created in the `dist` folder.

## 🏗️ Project Structure

```
SafeSteps/
├── src/
│   ├── components/
│   │   ├── ui/                 # Reusable UI components
│   │   └── layout/             # Layout components
│   ├── pages/
│   │   ├── ChildSafetyEmergencyContacts.tsx
│   │   ├── ChildSafetyRules.tsx
│   │   ├── ChildSafetyIncidentReporting.tsx
│   │   ├── ChildSafetyEducation.tsx
│   │   ├── ChildSafetyParentalControls.tsx
│   │   └── ...                 # Other pages
│   ├── contexts/               # React contexts
│   ├── hooks/                  # Custom hooks
│   ├── lib/                    # Utility functions
│   ├── styles/                 # Global styles
│   └── App.tsx                 # Main application component
├── public/                     # Static assets
├── package.json
├── vite.config.ts
└── README.md
```

## 🎯 Core Features Explained

### 1. Emergency Contacts System
- **Quick Access**: One-click calling to emergency contacts
- **Contact Management**: Organize contacts by priority and relationship
- **Real-time Status**: See which contacts are available
- **Emergency Procedures**: Step-by-step emergency response guides

### 2. Safety Rules & Guidelines
- **Interactive Learning**: Age-appropriate safety rules
- **Progress Tracking**: Monitor rule completion and understanding
- **Categories**: Home, School, Online, and Outdoor safety
- **Achievement System**: Gamified learning experience

### 3. Incident Reporting
- **Comprehensive Forms**: Detailed incident reporting
- **Multiple Types**: Injury, bullying, stranger danger, accidents
- **Severity Levels**: Critical, high, medium, low priority
- **Analytics Dashboard**: Track incident patterns and trends

### 4. Safety Education
- **Learning Modules**: Interactive educational content
- **Video Library**: Age-appropriate safety videos
- **Interactive Games**: Engaging safety learning games
- **Progress Tracking**: Monitor educational progress

### 5. Parental Controls
- **Screen Time Management**: Daily limits and bedtime controls
- **Content Filtering**: Age-appropriate content restrictions
- **Location Tracking**: Geofencing and safe zone monitoring
- **App Restrictions**: Control app usage and permissions

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🌟 Key Benefits

### For Parents
- **Complete Control**: Monitor and manage child's digital and physical safety
- **Peace of Mind**: Real-time alerts and comprehensive monitoring
- **Educational Tools**: Teach children important safety skills
- **Incident Management**: Track and respond to safety concerns

### For Children
- **Interactive Learning**: Engaging safety education through games and videos
- **Age-Appropriate Content**: Tailored safety information for different age groups
- **Achievement System**: Gamified learning experience
- **Safe Environment**: Protected digital and physical spaces

## 🛠️ Customization

### Adding New Safety Rules
1. Navigate to `src/pages/ChildSafetyRules.tsx`
2. Add new rules to the `safetyRules` object
3. Update categories and age groups as needed

### Adding New Emergency Contacts
1. Navigate to `src/pages/ChildSafetyEmergencyContacts.tsx`
2. Update the `emergencyContacts` object
3. Add new contact types and procedures

### Customizing Parental Controls
1. Navigate to `src/pages/ChildSafetyParentalControls.tsx`
2. Modify the `controlSettings` object
3. Add new control types and restrictions

## 🔒 Security Features

- **Authentication**: Secure user authentication system
- **Data Protection**: Encrypted data storage and transmission
- **Privacy Controls**: Granular privacy settings
- **Secure Communication**: Encrypted messaging and alerts

## 📱 Mobile Responsiveness

SafeSteps is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes and orientations

## 🤝 Contributing

We welcome contributions to SafeSteps! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Jesby Eliza Joseph**
- GitHub: [@JesbyEliza](https://github.com/JesbyEliza/SafeSteps.git)
- Project Repository: [SafeSteps](https://github.com/JesbyEliza/SafeSteps.git)

## 🆘 Support

For support, email support@safesteps.app or create an issue in the GitHub repository.

## 🔮 Future Enhancements

- AI-powered safety recommendations
- Advanced analytics and reporting
- Integration with IoT devices
- Mobile app development
- Multi-language support
- Advanced geofencing features

---

**SafeSteps** - Protecting children, empowering parents, building safer communities.

*Built with  by Jesby Eliza Joseph*