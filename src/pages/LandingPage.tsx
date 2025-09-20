import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/layout/ModeToggle";
import { 
  ArrowRight, 
  Heart, 
  Shield, 
  CheckCircle, 
  Sparkles, 
  Zap, 
  ArrowUpRight, 
  Users, 
  ChevronDown,
  Calendar,
  Activity,
  Moon,
  Lock,
  LineChart,
  Star,
  Quote,
  Award,
  Baby,
  Home,
  Phone,
  MapPin,
  Clock,
  Eye,
  AlertTriangle,
  Camera,
  Mic,
  Smartphone
} from "lucide-react";

const LandingPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  
  // Handle scroll events for animation effects
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Handle mouse movement for dynamic effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  
  // Calculate parallax and mouse-driven effects
  const calculateParallax = (factor: number) => {
    return scrollY * factor;
  };
  
  // Calculate mouse-driven tilt
  const calculateTilt = (element: HTMLElement | null) => {
    if (!element) return { x: 0, y: 0 };
    
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const tiltX = (mousePosition.x - centerX) / (rect.width / 2) * 5;
    const tiltY = (mousePosition.y - centerY) / (rect.height / 2) * 5;
    
    return { x: tiltX, y: -tiltY };
  };
  
  const heroTilt = calculateTilt(heroRef.current);
  
  // Animation values based on scroll position
  const heroOpacity = Math.max(0, 1 - scrollY / 800);
  const heroScale = Math.max(0.8, 1 - scrollY / 2000);
  const featuresSectionTranslateY = Math.max(0, 100 - scrollY / 5);
  
  // Add animated cursor effect
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setCursorPosition({ x: e.clientX, y: e.clientY });
      setCursorVisible(true);
    };
    
    const handleMouseLeave = () => {
      setCursorVisible(false);
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);
  
  // Update cursor position with smooth animation
  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate(${cursorPosition.x}px, ${cursorPosition.y}px)`;
    }
  }, [cursorPosition]);
  
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Custom cursor overlay */}
      <div 
        ref={cursorRef}
        className={`fixed w-8 h-8 rounded-full pointer-events-none z-50 mix-blend-difference transition-opacity duration-300 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{ 
          transform: `translate(${cursorPosition.x}px, ${cursorPosition.y}px)`,
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(4px)',
          marginLeft: '-16px',
          marginTop: '-16px',
          border: '1px solid rgba(255, 255, 255, 0.3)'
        }}
      ></div>
      
      {/* Animated background particles - improved with more dynamic elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        {[...Array(30)].map((_, i) => {
          const size = Math.random() * 100 + 50;
          const duration = Math.random() * 20 + 15;
          const delay = Math.random() * 5;
          const opacity = 0.15 + Math.random() * 0.15;
          
          return (
            <div 
              key={i}
              className={`absolute rounded-full bg-gradient-to-r ${
                i % 3 === 0 
                  ? 'from-health-primary/10 to-health-accent/10' 
                  : i % 3 === 1 
                  ? 'from-health-accent/10 to-purple-500/10' 
                  : 'from-purple-500/10 to-health-primary/10'
              }`}
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                opacity: opacity,
                animation: `float ${duration}s ease-in-out ${delay}s infinite`
              }}
            ></div>
          );
        })}
      </div>
      
      {/* Navigation - make it more modern with blur effect and animation */}
      <nav 
        className="container mx-auto px-4 py-6 flex items-center justify-between sticky top-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: `rgba(var(--background), ${Math.min(0.95, scrollY / 300)})`,
          backdropFilter: scrollY > 10 ? 'blur(10px)' : 'none',
          boxShadow: scrollY > 50 ? '0 4px 30px rgba(0, 0, 0, 0.05)' : 'none'
        }}
      >
        <div className="flex items-center space-x-2">
          <div className="relative">
            <div 
              className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-green-500 to-purple-500 rounded-full blur opacity-60 animate-pulse-subtle"
              style={{ 
                transform: `rotate(${scrollY / 20}deg)` 
              }}
            ></div>
            <Shield className="h-8 w-8 text-blue-500 relative" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">Safe Steps</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {['Features', 'How It Works', 'Safety', 'About'].map((item, index) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="relative text-sm font-medium group overflow-hidden"
            >
              <span className="relative z-10 group-hover:text-blue-500 transition-colors duration-300">{item}</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-green-500 group-hover:w-full transition-all duration-300"></span>
              <span className="absolute bottom-0 left-0 w-full h-0 bg-gradient-to-r from-blue-500/5 to-green-500/5 group-hover:h-full -z-10 transition-all duration-500"></span>
            </a>
          ))}
        </div>
        
        <div className="flex items-center space-x-4">
          <ModeToggle />
          <Button asChild variant="outline" className="rounded-full group overflow-hidden relative">
            <Link to="/login" className="flex items-center gap-1">
              <span className="relative z-10">Log In</span>
              <span className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-green-500/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            </Link>
          </Button>
          <Button asChild className="rounded-full bg-gradient-to-r from-blue-500 to-green-500 hover:opacity-90 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105 group relative overflow-hidden">
            <Link to="/register" className="flex items-center gap-1">
              <span className="relative z-10">Get Started</span>
              <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              <span className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            </Link>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="container mx-auto px-4 py-24 flex flex-col lg:flex-row items-center relative"
        style={{
          transform: `perspective(1000px) rotateX(${heroTilt.y}deg) rotateY(${heroTilt.x}deg) scale(${heroScale})`,
          opacity: heroOpacity
        }}
      >
        {/* Enhanced background geometric shapes with parallax */}
        <div 
          className="absolute -z-10 top-10 right-10 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-full blur-3xl"
          style={{ 
            transform: `translate3d(${calculateParallax(-0.12)}px, ${calculateParallax(0.07)}px, 0) scale(${1 + scrollY / 5000})`,
          }}
        ></div>
        <div 
          className="absolute -z-10 bottom-10 left-10 w-96 h-96 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full blur-3xl"
          style={{ 
            transform: `translate3d(${calculateParallax(0.12)}px, ${calculateParallax(-0.07)}px, 0) scale(${1 + scrollY / 6000})`,
          }}
        ></div>
        <div 
          className="absolute -z-10 top-40 left-20 w-48 h-48 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-full blur-3xl opacity-70"
          style={{ 
            transform: `translate3d(${calculateParallax(-0.05)}px, ${calculateParallax(-0.1)}px, 0) scale(${1 + scrollY / 7000})`,
          }}
        ></div>
        
        <div className="lg:w-1/2 space-y-8 animate-fade-in">
          <div 
            className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/10 to-green-500/10 text-blue-500 text-sm font-medium mb-2 backdrop-blur-sm border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 transform hover:scale-105 cursor-pointer"
            style={{ 
              transform: `translateY(${calculateParallax(-0.15)}px)` 
            }}
          >
            <Shield className="h-4 w-4 mr-1 animate-pulse" /> 
            <span className="relative">
              Advanced Child Safety Protection
              <span className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></span>
            </span>
          </div>
          
          <h1 
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            style={{ 
              transform: `translateY(${calculateParallax(-0.1)}px)` 
            }}
          >
            Keep Your <span className="relative inline-block">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-green-500 to-blue-500 bg-size-200 animate-gradient-x">Children Safe</span>
              <svg className="absolute -bottom-1 left-0 w-full h-2 text-blue-500/30" viewBox="0 0 120 10" preserveAspectRatio="none">
                <path d="M0,0 C30,7 70,5 120,0 L120,10 L0,10 Z" fill="currentColor"/>
              </svg>
            </span>
          </h1>
          
          <p 
            className="text-xl text-muted-foreground max-w-xl"
            style={{ 
              transform: `translateY(${calculateParallax(-0.05)}px)` 
            }}
          >
            Advanced AI-powered monitoring and protection system that keeps your children safe with real-time alerts, location tracking, and comprehensive safety features.
          </p>
          
          <div 
            className="pt-4 flex flex-wrap gap-4"
            style={{ 
              transform: `translateY(${calculateParallax(-0.02)}px)` 
            }}
          >
            <Button 
              asChild 
              size="lg" 
              className="rounded-full bg-gradient-to-r from-blue-500 to-green-500 hover:opacity-90 transition-all duration-300 group shadow-lg shadow-blue-500/10 hover:shadow-blue-500/30 relative overflow-hidden"
            >
              <Link to="/register" className="flex items-center gap-2 relative overflow-hidden">
                <span className="relative z-10">Start Protecting</span>
                <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </Link>
            </Button>
            <Button 
              asChild
              variant="outline" 
              size="lg" 
              className="rounded-full group hover:border-green-500/50 hover:bg-green-500/5 transition-all duration-300 relative overflow-hidden"
            >
              <Link to="/demo" className="flex items-center gap-2">
                <span className="relative z-10 group-hover:text-green-500 transition-colors duration-300">Watch Demo</span>
                <Camera className="h-4 w-4 relative z-10 group-hover:rotate-12 transition-transform duration-300 group-hover:text-green-500" />
                <div className="absolute inset-0 bg-green-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full group hover:border-blue-500/50 transition-all duration-300 relative overflow-hidden"
            >
              <Link to="#how-it-works" className="flex items-center gap-2">
                <span className="relative z-10 group-hover:text-blue-500 transition-colors duration-300">Learn More</span>
                <ArrowUpRight className="h-4 w-4 relative z-10 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 group-hover:text-blue-500" />
                <div className="absolute inset-0 bg-blue-500/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </Link>
            </Button>
          </div>
          
          <div 
            className="flex flex-wrap gap-6 pt-8"
            style={{ 
              transform: `translateY(${calculateParallax(0)}px)` 
            }}
          >
            {[
              { text: 'AI-Powered', icon: <Sparkles className="h-5 w-5 text-blue-500" /> },
              { text: 'Real-time Alerts', icon: <AlertTriangle className="h-5 w-5 text-green-500" /> },
              { text: 'Secure & Private', icon: <Shield className="h-5 w-5 text-blue-500" /> }
            ].map((feature, index) => (
              <div key={feature.text} className="flex items-center gap-2 group">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500/10 to-green-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-blue-500/10 group-hover:border-blue-500/30">
                  {feature.icon}
                </div>
                <span className="text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div 
          className="lg:w-1/2 mt-16 lg:mt-0 relative perspective-1000"
          style={{ 
            transform: `translateY(${calculateParallax(0.05)}px)` 
          }}
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-border/50 backdrop-blur-sm transform hover:scale-[1.01] transition-all duration-500 preserve-3d cursor-pointer hover:rotate-y-3 hover:rotate-x-3">
            <div className="absolute inset-0 bg-gradient-to-br from-health-primary/10 to-health-accent/10 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            
            {/* Dashboard Mockup instead of image */}
            <div className="w-full h-[400px] bg-card relative p-6">
              <div className="flex justify-between items-center mb-6">
                <div className="flex flex-col">
                  <span className="text-xl font-bold">Child Safety Dashboard</span>
                  <span className="text-sm text-muted-foreground">Monitoring Jesby Eliza (Age 8)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Shield className="h-4 w-4 text-green-500" />
                  </div>
                  <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Eye className="h-4 w-4 text-blue-500" />
                  </div>
                </div>
          </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Location", value: "School", icon: MapPin, color: "blue-500" },
                  { label: "Status", value: "Safe", icon: Shield, color: "green-500" },
                  { label: "Last Seen", value: "2 min ago", icon: Clock, color: "blue-500" }
                ].map((metric, i) => (
                  <div key={i} className="bg-card/80 backdrop-blur-sm shadow-sm rounded-xl p-3 border border-border/30">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-muted-foreground">{metric.label}</span>
                      <div className={`h-6 w-6 rounded-full bg-${metric.color}/20 flex items-center justify-center`}>
                        <metric.icon className={`h-3 w-3 text-${metric.color}`} />
                      </div>
                    </div>
                    <div className="text-xl font-semibold">{metric.value}</div>
                  </div>
                ))}
              </div>
              
              <div className="relative h-32 bg-muted/30 rounded-xl p-4 mb-6">
                <div className="absolute inset-0 flex items-end px-4 pb-4">
                  {[40, 70, 55, 80, 60, 90, 75].map((h, i) => (
                    <div key={i} className="flex-1 flex justify-center">
                      <div 
                        className="w-5 rounded-t-full bg-gradient-to-t from-blue-500 to-green-500"
                        style={{ height: `${h}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
                <div className="relative z-10 flex justify-between">
                  <span className="text-sm font-medium">Safety Score</span>
                  <span className="text-xs text-muted-foreground">+5% this week</span>
                </div>
            </div>

              <div className="bg-card/80 backdrop-blur-sm rounded-xl p-4 border border-border/30">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Safety Alert</div>
                    <div className="text-xs text-muted-foreground">Jesby Eliza left school zone - checking location</div>
                  </div>
                  <Button variant="ghost" size="sm" className="ml-auto h-8 w-8 p-0 rounded-full">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </div>
          <div 
            className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-gradient-to-r from-health-primary/20 to-health-accent/20 rounded-2xl blur-sm"
            style={{
              transform: `translate3d(${mousePosition.x / 100}px, ${mousePosition.y / 100}px, 0)`,
            }}
          ></div>
          
          {/* Floating elements */}
          <div 
            className="absolute -top-8 -left-8 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg transform -rotate-6 animate-pulse-subtle hover:scale-105 transition-transform duration-300 backdrop-blur-md bg-white/80 dark:bg-gray-800/80 border border-white/20 dark:border-gray-700/20"
            style={{
              transform: `translate3d(${mousePosition.x / -80 - 10}px, ${mousePosition.y / -80 - 10}px, 20px) rotate(-6deg)`,
            }}
          >
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                <Shield className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Safety Score</div>
                <div className="text-sm font-semibold">98% Safe</div>
              </div>
            </div>
          </div>
          
          <div 
            className="absolute -bottom-8 right-12 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg transform rotate-3 animate-pulse-subtle delay-300 hover:scale-105 transition-transform duration-300 backdrop-blur-md bg-white/80 dark:bg-gray-800/80 border border-white/20 dark:border-gray-700/20"
            style={{
              transform: `translate3d(${mousePosition.x / 80 + 10}px, ${mousePosition.y / 80 + 10}px, 30px) rotate(3deg)`,
            }}
          >
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                <Eye className="h-4 w-4" />
        </div>
              <div>
                <div className="text-xs text-muted-foreground">Live Monitor</div>
                <div className="text-sm font-semibold">Active</div>
          </div>
            </div>
          </div>
            </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
          <span className="text-xs text-muted-foreground mb-2">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-muted-foreground/70 rounded-full animate-bounce-slow"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        className="relative py-32 overflow-hidden"
        style={{ 
          transform: `translateY(${featuresSectionTranslateY}px)`,
          opacity: Math.min(1, (scrollY - 100) / 400)
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16 relative">
            <div 
              className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-sm font-medium mb-4 backdrop-blur-sm border border-blue-500/20 transform hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <Shield className="h-4 w-4 mr-1" /> <span className="relative">Safety Features
              <span className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></span></span>
            </div>
            <h2 
              className="text-4xl font-bold mb-4 relative inline-block"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">Comprehensive Child Protection</span>
              <div className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent rounded-full"></div>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
              Advanced AI-powered monitoring system that keeps your children safe with real-time alerts, location tracking, and comprehensive safety features.
            </p>
            <div 
              className="absolute -z-10 top-1/2 left-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
              style={{ 
                transform: `translate(-50%, -50%) scale(${1 + scrollY / 5000})` 
              }}
            ></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Add feature cards with more modern styling */}
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="relative group"
                style={{ 
                  transform: `translateY(${Math.max(0, 50 - (scrollY - 300) / 8)}px)`,
                  opacity: Math.min(1, (scrollY - 300) / 400),
                  transitionDelay: `${index * 100}ms`
                }}
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl blur opacity-20 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="bg-card rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-border/50 backdrop-blur-sm relative h-full overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                  
                  {/* Decorative elements */}
                  <div className="absolute -right-12 -top-12 w-24 h-24 rounded-full bg-gradient-to-br from-blue-500/10 to-green-500/10 blur-xl group-hover:scale-150 transition-transform duration-700 ease-in-out"></div>
                  <div className="absolute -left-6 -bottom-6 w-12 h-12 rounded-full bg-gradient-to-tr from-green-500/10 to-blue-500/10 blur-lg group-hover:scale-150 transition-transform duration-700 ease-in-out"></div>
                  
                  <div className="relative z-10">
                    {/* Feature Image */}
                    <div className="mb-6 rounded-xl overflow-hidden h-32 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950/20 dark:to-green-950/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <img 
                        src={`https://images.unsplash.com/photo-${index === 0 ? '1573496359142-b8d87734a5a2' : index === 1 ? '1558618666-fcd25c85cd64' : index === 2 ? '1560472354-b33ff0c44a43' : index === 3 ? '1556742049-0cfed4f6a45d' : index === 4 ? '1573496359142-b8d87734a5a2' : '1558618666-fcd25c85cd64'}?w=400&h=200&fit=crop&crop=center`}
                        alt={feature.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                      <div className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/90 dark:bg-gray-800/90 flex items-center justify-center shadow-lg">
                        <feature.icon className="h-4 w-4 text-blue-500" />
                      </div>
                    </div>
                    
                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500 to-green-500 p-0.5 mb-6 text-white shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-500 group-hover:scale-110 relative">
                      <div className="h-full w-full bg-card rounded-xl flex items-center justify-center">
                        <feature.icon className="h-7 w-7 text-transparent bg-clip-text bg-gradient-to-br from-blue-500 to-green-500" />
                      </div>
                      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-all duration-500"></div>
              </div>
                    <h3 className="text-xl font-semibold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground group-hover:from-blue-500 group-hover:to-green-500 transition-colors duration-500 flex items-center">
                      {feature.title}
                      <div className="ml-2 h-px w-0 bg-gradient-to-r from-blue-500 to-green-500 group-hover:w-12 transition-all duration-300"></div>
                    </h3>
                    <p className="text-muted-foreground group-hover:text-foreground/80 transition-colors duration-500">
                      {feature.description}
                    </p>
                    
                    <div className="h-0 overflow-hidden group-hover:h-8 transition-all duration-500 mt-0 group-hover:mt-4 opacity-0 group-hover:opacity-100">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="p-0 h-auto text-sm text-blue-500 flex items-center gap-1 hover:bg-transparent hover:text-green-500"
                      >
                        Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </Button>
            </div>
              </div>
            </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-32 relative">
        <div className="text-center mb-20 relative">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-sm font-medium mb-4 backdrop-blur-sm border border-blue-500/20 cursor-pointer transform hover:scale-105 transition-transform duration-300">
            <Sparkles className="h-4 w-4 mr-1" /> <span className="relative">The Process
            <span className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></span></span>
          </div>
          <h2 className="text-4xl font-bold mb-4 relative inline-block">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">How It Works</span>
            <div className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-green-500/30 to-transparent rounded-full"></div>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            Our platform uses cutting-edge AI to provide you with comprehensive child safety monitoring.
          </p>
          <div 
            className="absolute -z-10 top-1/2 left-1/2 w-96 h-96 bg-green-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
            style={{ 
              transform: `translate(-50%, -50%) scale(${1 + scrollY / 8000})` 
            }}
          ></div>
        </div>

        <div className="grid md:grid-cols-3 gap-10 relative">
          {/* Connection line with animated gradient */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2 z-0 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 via-green-500 to-blue-500"
              style={{
                width: '200%',
                animation: 'gradient-x 8s linear infinite'
              }}
            ></div>
          </div>
          
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="text-center relative z-10"
              style={{ 
                opacity: Math.min(1, (scrollY - 700) / 400),
                transform: `translateY(${Math.max(0, 50 - (scrollY - 700) / 10)}px)`,
                transitionDelay: `${index * 200}ms`
              }}
            >
              <div className="relative mx-auto mb-8 group hover:scale-110 transition-transform duration-500">
                {/* Number bubble with gradient border */}
                <div className="relative h-20 w-20">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-green-500 blur-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute inset-0.5 rounded-full bg-background"></div>
                  <div className="absolute inset-2 rounded-full bg-gradient-to-r from-blue-500/10 to-green-500/10 group-hover:from-blue-500/20 group-hover:to-green-500/20 flex items-center justify-center transition-all duration-500">
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">
                      {index + 1}
                    </span>
                  </div>
                </div>
                
                {/* Decorative dots */}
                <div className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-4 flex gap-1 md:hidden">
                  {index < steps.length - 1 && (
                    <>
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-500/40"></div>
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-500/30"></div>
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-500/20"></div>
                    </>
                  )}
                </div>
            </div>
              
              <div className="bg-card border border-border/50 rounded-xl p-6 backdrop-blur-sm transform transition-transform duration-300 hover:-translate-y-2 group hover:shadow-lg hover:border-blue-500/20 relative overflow-hidden">
                {/* Decorative gradient background */}
                <div className="absolute -inset-10 bg-gradient-to-br from-blue-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-2xl"></div>
                
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground group-hover:text-foreground/90 transition-colors duration-300">
                  {step.description}
                </p>
                
                <div className="mt-4 h-0 overflow-hidden group-hover:h-8 transition-all duration-300 opacity-0 group-hover:opacity-100">
                  <Button 
                    variant="link" 
                    size="sm" 
                    className="p-0 h-auto text-sm text-blue-500"
                  >
                    Learn more
                  </Button>
                </div>
          </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="container mx-auto px-4 py-32 relative">
        <div 
          className="absolute -z-10 right-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"
          style={{ 
            transform: `translate(20%, -50%) scale(${1 + scrollY / 8000})` 
          }}
        ></div>
        <div 
          className="absolute -z-10 left-0 top-1/3 -translate-y-1/2 w-64 h-64 bg-green-500/5 rounded-full blur-3xl"
          style={{ 
            transform: `translate(-20%, -50%) scale(${1 + scrollY / 9000})` 
          }}
        ></div>
        
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-sm font-medium mb-4 backdrop-blur-sm border border-green-500/20 cursor-pointer transform hover:scale-105 transition-transform duration-300">
            <Users className="h-4 w-4 mr-1" /> <span className="relative">Parent Stories
            <span className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></span></span>
          </div>
          <h2 className="text-4xl font-bold mb-4 relative inline-block">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">What Our Users Say</span>
            <div className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent rounded-full"></div>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
            Hear from parents about how Safe Steps has given them peace of mind and kept their children safe.
              </p>
            </div>
            
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="p-6 rounded-2xl border border-border group hover:border-blue-500/20 relative bg-card/80 backdrop-blur-sm transform hover:-translate-y-2 transition-all duration-500 hover:shadow-xl"
              style={{ 
                opacity: Math.min(1, (scrollY - 1200) / 600),
                transform: `translateY(${Math.max(0, 60 - (scrollY - 1200) / 10)}px) scale(${Math.min(1, 0.9 + (scrollY - 1200) / 6000)})`,
                transitionDelay: `${index * 100}ms` 
              }}
            >
              {/* Decorative gradient background */}
              <div className="absolute -inset-10 bg-gradient-to-br from-blue-500/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full blur-2xl"></div>
              
              {/* Quote mark */}
              <div className="absolute -top-3 -left-2 text-6xl text-blue-500/10 group-hover:text-blue-500/20 transition-colors duration-300">
                <Quote />
              </div>
              
              <div className="flex flex-col h-full">
                <div className="mb-4">
                  <div className="flex">
                    {Array(5).fill(0).map((_, starIndex) => (
                      <Star 
                        key={starIndex} 
                        className={`h-5 w-5 ${
                          starIndex < testimonial.rating 
                            ? 'text-yellow-400 fill-yellow-400' 
                            : 'text-muted-foreground/20'
                        } transition-transform group-hover:scale-110 duration-300`}
                        style={{ transitionDelay: `${starIndex * 50}ms` }}
                      />
                    ))}
            </div>
                </div>
                <p className="text-lg text-foreground/90 flex-grow mb-6 leading-relaxed relative">
                  <span className="relative">
                    {testimonial.text}
                    <span className="absolute -bottom-2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                  </span>
                </p>
                <div className="flex items-center mt-auto">
                  <div className="relative mr-4 h-12 w-12 overflow-hidden rounded-full border-2 border-transparent group-hover:border-blue-500/30 transition-all duration-500">
                    <img 
                      src={`https://images.unsplash.com/photo-${index === 0 ? '1494790108755-2616b612b786' : index === 1 ? '1507003211169-0a1dd7228f2d' : '1438761681033-6461ffad8d80'}?w=100&h=100&fit=crop&crop=face`}
                      alt={testimonial.name} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
                <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                  
                  {/* Decorative badge */}
                  {testimonial.achievement && (
                    <div className="ml-auto p-1.5 rounded-full bg-blue-500/10 text-blue-500 text-xs font-medium border border-blue-500/20 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 group-hover:translate-x-0 flex items-center">
                      <Award className="h-3 w-3 mr-1" />
                      <span>{testimonial.achievement}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          </div>
        
        <div className="mt-16 text-center">
          <Button 
            variant="outline" 
            className="group rounded-full bg-background hover:bg-blue-500/5 border border-border hover:border-blue-500/20 transition-all duration-300"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground/80 to-foreground/60 group-hover:from-blue-500 group-hover:to-green-500 transition-all duration-300">View all testimonials</span>
            <ArrowRight className="ml-2 h-4 w-4 text-foreground/60 group-hover:text-blue-500 transition-colors duration-300 transform group-hover:translate-x-1" />
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-32 relative">
        <div 
          className="relative overflow-hidden rounded-3xl transform hover:scale-[1.01] transition-all duration-500 group cursor-pointer"
          style={{ 
            opacity: Math.min(1, (scrollY - 1200) / 400),
            transform: `translateY(${Math.max(0, 50 - (scrollY - 1200) / 10)}px)`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500"></div>
          <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="absolute inset-0 opacity-20 bg-grid-pattern"></div>
          <div 
            className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-green-500 blur opacity-30 group-hover:opacity-100 transition-all duration-700"
            style={{
              transform: `translate3d(${mousePosition.x / 100}px, ${mousePosition.y / 100}px, 0)`,
            }}
          ></div>
          
          <div className="relative p-12 md:p-20 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Keep Your Children Safe?</h2>
            <p className="mb-10 max-w-2xl mx-auto text-white/90 text-lg">
            Join thousands of parents who trust Safe Steps to protect their children with advanced AI monitoring and real-time alerts.
          </p>
            <Button 
              asChild 
              size="lg" 
              className="bg-white text-blue-500 hover:bg-white/90 rounded-full group shadow-lg shadow-white/30 hover:shadow-white/50 transition-all duration-300 transform hover:scale-105"
            >
              <Link to="/register" className="flex items-center gap-2 relative overflow-hidden">
                <span className="relative z-10">Start Protecting Today</span>
                <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                <div className="absolute inset-0 bg-blue-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </Link>
          </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 py-16 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full blur opacity-60"></div>
                <Shield className="h-7 w-7 text-blue-500 relative" />
              </div>
              <span className="text-xl font-bold">Safe Steps</span>
            </div>
            <div className="flex flex-wrap gap-8">
              {['Home', 'Features', 'Safety', 'About Us', 'Contact', 'Privacy', 'Terms'].map(item => (
                <Link 
                  key={item} 
                  to="#" 
                  className="text-muted-foreground hover:text-foreground transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-green-500 group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
            </div>
          </div>
          <div className="text-center text-muted-foreground text-sm">
            © {new Date().getFullYear()} Safe Steps. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

// Data for features section
const features = [
  {
    title: "Real-time Location Tracking",
    icon: MapPin,
    description: "Monitor your child's location in real-time with GPS tracking and geofencing alerts for safe zones."
  },
  {
    title: "Emergency Alerts",
    icon: AlertTriangle,
    description: "Instant notifications when your child needs help or enters restricted areas with emergency response features."
  },
  {
    title: "AI Safety Monitoring",
    icon: Eye,
    description: "Advanced AI analyzes behavior patterns and environment to detect potential safety risks and threats."
  },
  {
    title: "Secure Communication",
    icon: Phone,
    description: "Safe communication channels with your child including voice calls, messages, and emergency contacts."
  },
  {
    title: "Activity Monitoring",
    icon: Activity,
    description: "Track your child's daily activities, screen time, and digital interactions to ensure healthy habits."
  },
  {
    title: "Parent Dashboard",
    icon: Home,
    description: "Comprehensive dashboard with all safety metrics, alerts, and insights about your child's wellbeing."
  }
];

// Data for how it works section
const steps = [
  {
    title: "Setup & Connect",
    description: "Install our app on your child's device and set up safety zones, emergency contacts, and monitoring preferences."
  },
  {
    title: "AI Monitoring",
    description: "Our advanced AI continuously monitors your child's location, activities, and environment for safety risks."
  },
  {
    title: "Instant Alerts",
    description: "Receive immediate notifications and alerts when your child needs help or enters potentially unsafe situations."
  }
];

// Data for testimonials section
const testimonials = [
  {
    text: "SafeChild gives me peace of mind knowing my daughter is always protected. The real-time alerts and location tracking are incredible.",
    rating: 5,
    avatar: "/avatar1.jpg",
    name: "Jesby Eliza",
    title: "Mother of 2",
    achievement: "2-year user"
  },
  {
    text: "As a working parent, I can't always be there physically. This app lets me monitor my son's safety and respond instantly when needed.",
    rating: 5,
    avatar: "/avatar2.jpg",
    name: "David Chen",
    title: "Working Father"
  },
  {
    text: "The AI safety monitoring is amazing. It detected when my child was in an unsafe situation and alerted me immediately. Lifesaver!",
    rating: 5,
    avatar: "/avatar3.jpg",
    name: "Maria Rodriguez",
    title: "Safety Advocate"
  }
];

export default LandingPage;
