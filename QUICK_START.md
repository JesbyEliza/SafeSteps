# SafeSteps - Quick Start Guide

**Developer**: [Jesby Eliza Joseph](https://github.com/JesbyEliza/SafeSteps.git)

## 🚀 Quick Setup (5 Minutes)

### 1. Clone the Repository
```bash
git clone https://github.com/JesbyEliza/SafeSteps.git
cd SafeSteps
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open in Browser
Navigate to `http://localhost:5173`

## 🎯 Key Features Overview

### Emergency Contacts
- Quick access to emergency contacts
- One-click calling functionality
- Emergency procedure guides
- Contact management system

### Safety Rules
- Interactive safety guidelines
- Age-appropriate content
- Progress tracking
- Achievement system

### Incident Reporting
- Comprehensive reporting forms
- Multiple incident types
- Severity classification
- Analytics dashboard

### Safety Education
- Learning modules
- Educational videos
- Interactive games
- Progress tracking

### Parental Controls
- Screen time management
- Content filtering
- Location tracking
- App restrictions

## 🔧 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 📱 Testing the Application

1. **Register/Login**: Create an account or login
2. **Navigate**: Use the sidebar to explore different features
3. **Emergency Contacts**: Add and manage emergency contacts
4. **Safety Rules**: Review and complete safety rules
5. **Incident Reporting**: Test the incident reporting system
6. **Education**: Explore learning modules and games
7. **Parental Controls**: Configure monitoring settings

## 🛠️ Customization

### Adding New Safety Rules
1. Open `src/pages/ChildSafetyRules.tsx`
2. Add rules to the `safetyRules` object
3. Update categories and age groups

### Modifying Emergency Contacts
1. Open `src/pages/ChildSafetyEmergencyContacts.tsx`
2. Update the `emergencyContacts` object
3. Add new contact types

### Customizing Parental Controls
1. Open `src/pages/ChildSafetyParentalControls.tsx`
2. Modify the `controlSettings` object
3. Add new control types

## 🐛 Troubleshooting

### Common Issues

**Port already in use**
```bash
# Kill process on port 5173
npx kill-port 5173
# Or use different port
npm run dev -- --port 3000
```

**Build errors**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors**
```bash
# Check types
npm run type-check
```

## 📞 Support

For issues and questions:
- GitHub Issues: [SafeSteps Issues](https://github.com/JesbyEliza/SafeSteps.git/issues)
- Developer: [Jesby Eliza Joseph](https://github.com/JesbyEliza/SafeSteps.git)

---

**SafeSteps** - Your child's safety is our priority.

*Built by Jesby Eliza Joseph*
