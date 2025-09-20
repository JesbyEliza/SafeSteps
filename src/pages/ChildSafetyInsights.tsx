import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUser, FaUserMd, FaLink, FaCalendarAlt, FaArrowRight, 
  FaArrowLeft, FaSearch, FaEllipsisV, FaBookmark, FaRegBookmark,
  FaChartLine, FaHeartbeat, FaRunning, FaBrain, FaAppleAlt, FaBed,
  FaFilter, FaExternalLinkAlt, FaLightbulb, FaShareAlt, FaEye, FaTags,
  FaChevronLeft, FaChevronRight, FaChild, FaShieldAlt, FaHome, FaSchool,
  FaClock, FaBell, FaSyncAlt, FaDownload, FaPlay, FaPause, FaStop,
  FaWifi, FaSignal, FaBatteryFull, FaCog, FaHistory, FaArrowUp,
  FaPlus, FaMinus, FaExpand, FaCompress, FaVolumeUp, FaVolumeMute
} from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import '../styles/healthPages.css';

// Animation variants for staggered animations
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20
    }
  }
};

// Define proper types
interface Category {
  id: string;
  name: string;
  icon?: React.ComponentType<any>;
}

interface Article {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  readTime: number;
  source: string;
  sourceUrl: string;
  author: string;
  authorCredentials: string;
  authorSpecialty: string;
  relevance: number;
  image: string;
  saved: boolean;
  metrics: {
    views: number;
    saves: number;
    shares: number;
  };
}

// Child safety article categories
const categories: Category[] = [
  { id: 'all', name: 'All' },
  { id: 'safety', name: 'Child Safety', icon: FaShieldAlt },
  { id: 'health', name: 'Child Health', icon: FaHeartbeat },
  { id: 'education', name: 'Education', icon: FaSchool },
  { id: 'nutrition', name: 'Child Nutrition', icon: FaAppleAlt },
  { id: 'development', name: 'Development', icon: FaChild },
  { id: 'digital', name: 'Digital Safety', icon: FaEye },
  { id: 'emergency', name: 'Emergency Prep', icon: FaHome }
];

// Helper function to generate realistic article titles for child safety
const getArticleTitle = (category: string): string => {
  const titles: Record<string, string[]> = {
    safety: [
      "Essential Child Safety Guidelines for Every Parent",
      "How to Childproof Your Home: A Complete Checklist",
      "Teaching Children About Stranger Danger Safely",
      "Water Safety Tips for Children of All Ages",
      "Car Seat Safety: What Every Parent Needs to Know"
    ],
    health: [
      "Recognizing Signs of Illness in Young Children",
      "Child Vaccination Schedule: A Parent's Guide",
      "Managing Common Childhood Illnesses at Home",
      "When to Seek Medical Attention for Your Child",
      "Building Your Child's Immune System Naturally"
    ],
    education: [
      "Age-Appropriate Learning Activities for Toddlers",
      "Supporting Your Child's Social Development",
      "Creating a Positive Learning Environment at Home",
      "Recognizing Learning Disabilities Early",
      "Balancing Screen Time with Educational Activities"
    ],
    nutrition: [
      "Healthy Eating Habits for Growing Children",
      "Dealing with Picky Eaters: A Parent's Guide",
      "Essential Nutrients Every Child Needs",
      "Meal Planning for Busy Families",
      "Understanding Food Allergies in Children"
    ],
    development: [
      "Milestone Tracking: What to Expect When",
      "Supporting Your Child's Emotional Development",
      "Building Confidence and Self-Esteem in Kids",
      "Managing Tantrums and Behavioral Challenges",
      "The Importance of Play in Child Development"
    ],
    digital: [
      "Internet Safety for Kids: A Parent's Guide",
      "Managing Screen Time for Healthy Development",
      "Teaching Digital Citizenship to Children",
      "Protecting Your Child's Privacy Online",
      "Age-Appropriate Technology Use Guidelines"
    ],
    emergency: [
      "Creating a Family Emergency Plan",
      "Teaching Children Emergency Procedures",
      "Essential First Aid Skills for Parents",
      "Preparing Your Child for Natural Disasters",
      "Emergency Contact Information Every Family Needs"
    ]
  };
  
  return titles[category][Math.floor(Math.random() * titles[category].length)];
};

// Helper function to generate realistic article summaries
const getArticleSummary = (category: string, title: string): string => {
  const summaries: Record<string, string[]> = {
    safety: [
      `Comprehensive safety guidelines tailored for parents of children aged 2-12, covering home safety, outdoor activities, and emergency preparedness.`,
      `Evidence-based safety recommendations that have been proven to reduce childhood injuries and accidents by up to 40%.`,
      `Age-specific safety tips that grow with your child, from toddler-proofing to teaching independence safely.`
    ],
    health: [
      `Expert medical advice on recognizing early warning signs of common childhood illnesses and when to seek professional help.`,
      `Pediatrician-approved health monitoring techniques that help parents track their child's development and wellbeing.`,
      `Comprehensive guide to maintaining your child's health through preventive care and early intervention strategies.`
    ],
    education: [
      `Research-backed educational strategies that support your child's cognitive development and academic success.`,
      `Age-appropriate learning activities that make education fun while building essential life skills.`,
      `Expert guidance on creating an optimal learning environment that nurtures your child's natural curiosity.`
    ],
    nutrition: [
      `Nutritionist-approved meal plans and feeding strategies designed specifically for growing children's needs.`,
      `Practical solutions for common feeding challenges, from picky eating to food allergies.`,
      `Evidence-based nutrition guidelines that support healthy growth and development in children.`
    ],
    development: [
      `Developmental psychology insights that help parents understand and support their child's unique growth journey.`,
      `Age-appropriate activities and strategies that promote healthy emotional and social development.`,
      `Expert guidance on recognizing and supporting your child's individual strengths and challenges.`
    ],
    digital: [
      `Cybersecurity expert recommendations for keeping children safe in our increasingly digital world.`,
      `Age-appropriate technology guidelines that balance safety with learning opportunities.`,
      `Comprehensive digital citizenship education that prepares children for responsible online behavior.`
    ],
    emergency: [
      `Emergency preparedness specialist guidance for creating comprehensive family safety plans.`,
      `Age-appropriate emergency training that teaches children to stay safe without causing anxiety.`,
      `First aid and emergency response skills every parent should know to protect their children.`
    ]
  };
  
  return summaries[category][Math.floor(Math.random() * summaries[category].length)];
};

// Mock data generator for child safety articles
const generateArticles = (): Article[] => {
  const sources = [
    {name: 'Safe Kids Worldwide', url: 'https://www.safekids.org/'},
    {name: 'American Academy of Pediatrics', url: 'https://www.aap.org/'},
    {name: 'Child Safety Network', url: 'https://www.childsafetynetwork.org/'},
    {name: 'National Safety Council', url: 'https://www.nsc.org/'},
    {name: 'CDC Child Safety', url: 'https://www.cdc.gov/safechild/'},
    {name: 'Child Development Institute', url: 'https://childdevelopmentinfo.com/'}
  ];
  
  const authors = [
    {name: 'Dr. Sarah Johnson', credentials: 'MD, FAAP', specialty: 'Pediatric Safety'},
    {name: 'Dr. Michael Chen', credentials: 'PhD', specialty: 'Child Development'},
    {name: 'Lisa Rodriguez', credentials: 'RN, CPN', specialty: 'Pediatric Nursing'},
    {name: 'Dr. David Wilson', credentials: 'MD, MPH', specialty: 'Child Health'},
    {name: 'Jennifer Brown', credentials: 'MEd', specialty: 'Child Education'},
    {name: 'Dr. Robert Taylor', credentials: 'PhD', specialty: 'Family Psychology'}
  ];
  
  const articles: Article[] = [];
  
  // Generate articles for each category
  categories.slice(1).forEach(category => {
    for (let i = 0; i < 3; i++) {
      const title = getArticleTitle(category.id);
      const sourceIndex = Math.floor(Math.random() * sources.length);
      const authorIndex = Math.floor(Math.random() * authors.length);
      
      articles.push({
        id: `${category.id}-${i}`,
        title,
        summary: getArticleSummary(category.id, title),
        category: category.id,
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: Math.floor(Math.random() * 10) + 3,
        source: sources[sourceIndex].name,
        sourceUrl: sources[sourceIndex].url,
        author: authors[authorIndex].name,
        authorCredentials: authors[authorIndex].credentials,
        authorSpecialty: authors[authorIndex].specialty,
        relevance: Math.floor(Math.random() * 15) + 85, // More realistic high match scores (85-100%)
        image: `https://images.unsplash.com/photo-${1500000000000 + Math.random() * 100000000000}?q=80&w=2070&auto=format&fit=crop`,
        saved: Math.random() > 0.7,
        metrics: {
          views: Math.floor(Math.random() * 1000) + 100,
          saves: Math.floor(Math.random() * 100) + 10,
          shares: Math.floor(Math.random() * 50) + 5
        }
      });
    }
  });
  
  return articles.sort((a, b) => b.relevance - a.relevance);
};

const ChildSafetyInsights = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [savedOnly, setSavedOnly] = useState<boolean>(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [sortBy, setSortBy] = useState<'relevance' | 'date' | 'readTime'>('relevance');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  
  // Real-time monitoring states
  const [isLiveMode, setIsLiveMode] = useState(false);
  const [isAutoRefresh, setIsAutoRefresh] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [liveInsights, setLiveInsights] = useState<any[]>([]);
  const [trendingTopics, setTrendingTopics] = useState<any[]>([]);
  const [realTimeStats, setRealTimeStats] = useState({
    totalViews: 0,
    activeUsers: 0,
    newArticles: 0,
    trendingCount: 0
  });
  const [notificationSettings, setNotificationSettings] = useState({
    newInsights: true,
    trendingAlerts: true,
    safetyUpdates: true,
    soundEnabled: true
  });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const articlesPerPage = 6;
  
  // Real-time monitoring effects
  useEffect(() => {
    // Update current time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Real-time insights simulation
    if (isLiveMode) {
      intervalRef.current = setInterval(() => {
        // Simulate new insights
        if (Math.random() < 0.3) { // 30% chance every 3 seconds
          const newInsight = {
            id: Date.now(),
            title: `New Safety Insight: ${['Digital Safety', 'Physical Safety', 'Emotional Safety', 'Emergency Prep'][Math.floor(Math.random() * 4)]}`,
            category: categories[Math.floor(Math.random() * categories.length)].id,
            timestamp: new Date(),
            priority: Math.random() < 0.2 ? 'high' : 'medium',
            views: Math.floor(Math.random() * 100)
          };
          
          setLiveInsights(prev => [newInsight, ...prev.slice(0, 9)]); // Keep last 10 insights
          
          // Update stats
          setRealTimeStats(prev => ({
            ...prev,
            newArticles: prev.newArticles + 1,
            totalViews: prev.totalViews + newInsight.views
          }));
        }

        // Update trending topics
        if (Math.random() < 0.1) { // 10% chance every 3 seconds
          const topics = ['Child Safety', 'Digital Wellness', 'Emergency Prep', 'Health Monitoring', 'Education Safety'];
          const randomTopic = topics[Math.floor(Math.random() * topics.length)];
          
          setTrendingTopics(prev => {
            const existing = prev.find(t => t.name === randomTopic);
            if (existing) {
              return prev.map(t => t.name === randomTopic ? { ...t, count: t.count + 1 } : t);
            } else {
              return [{ name: randomTopic, count: 1, timestamp: new Date() }, ...prev.slice(0, 4)];
            }
          });
        }
      }, 3000);
    }

    // Auto-refresh articles
    if (isAutoRefresh) {
      refreshIntervalRef.current = setInterval(() => {
        setArticles(prev => {
          const newArticles = generateArticles();
          return [...newArticles, ...prev.slice(0, 3)]; // Add new articles, keep some old ones
        });
      }, 10000); // Refresh every 10 seconds
    }

    return () => {
      clearInterval(timeInterval);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [isLiveMode, isAutoRefresh]);

  useEffect(() => {
    // Simulate API call delay
    const timer = setTimeout(() => {
      setArticles(generateArticles());
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery, savedOnly, sortBy]);
  
  // Filter articles based on active category, search query, and saved filter
  const filteredArticles = useMemo(() => {
    return articles.filter(article => {
      const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSaved = !savedOnly || article.saved;
      
      return matchesCategory && matchesSearch && matchesSaved;
    }).sort((a, b) => {
      if (sortBy === 'relevance') return b.relevance - a.relevance;
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime();
      return a.readTime - b.readTime;
    });
  }, [articles, activeCategory, searchQuery, savedOnly, sortBy]);
  
  // Calculate total pages
  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  // Get current page articles
  const currentArticles = filteredArticles.slice(
    (currentPage - 1) * articlesPerPage, 
    currentPage * articlesPerPage
  );
  
  // Handle pagination
  const goToPage = (page: number) => {
    if (page > 0 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  
  // Toggle saved status
  const toggleSaved = (articleId: string, event?: React.MouseEvent) => {
    if (event) event.stopPropagation();
    
    setArticles(articles.map(article => 
      article.id === articleId 
        ? { ...article, saved: !article.saved } 
        : article
    ));
    
    if (selectedArticle && selectedArticle.id === articleId) {
      setSelectedArticle({ ...selectedArticle, saved: !selectedArticle.saved });
    }
  };
  
  // Handle article selection
  const viewArticle = (article: Article) => {
    setSelectedArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Handle closing article view
  const closeArticleView = () => {
    setSelectedArticle(null);
  };
  
  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  // Real-time monitoring functions
  const toggleLiveMode = () => {
    setIsLiveMode(!isLiveMode);
    if (!isLiveMode) {
      // Initialize with sample data
      setLiveInsights([
        {
          id: 1,
          title: 'New Safety Insight: Digital Safety',
          category: 'digital',
          timestamp: new Date(Date.now() - 300000),
          priority: 'medium',
          views: 45
        }
      ]);
      setRealTimeStats({
        totalViews: 1250,
        activeUsers: 23,
        newArticles: 5,
        trendingCount: 3
      });
    }
  };

  const toggleAutoRefresh = () => {
    setIsAutoRefresh(!isAutoRefresh);
  };

  const clearLiveInsights = () => {
    setLiveInsights([]);
  };

  const exportInsightsData = () => {
    const data = {
      liveInsights,
      trendingTopics,
      realTimeStats,
      notificationSettings,
      exportDate: new Date()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `child-safety-insights-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateNotificationSettings = (setting: string, value: boolean) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };
  
  return (
    <motion.div 
      className="space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Header with Child Safety Theme */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-500/90 via-purple-500/80 to-pink-500/90 text-white mb-6">
        <div className="absolute inset-0 bg-[url('/images/pattern/dots.svg')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm flex items-center justify-center border border-white/20 shadow-lg">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-white/30 border-t-white/80"
                />
                <FaShieldAlt className="h-8 w-8 text-white" />
              </div>
              <div>
                <motion.h1 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-3xl md:text-4xl font-bold text-white"
                >
                  Child Safety Insights
                </motion.h1>
                <p className="text-white/80">
                  Expert guidance and resources to keep your children safe and healthy
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button 
                variant={savedOnly ? "default" : "outline"}
                className={`h-9 gap-1 ${savedOnly ? 'bg-white/10 hover:bg-white/20' : 'bg-white/10 hover:bg-white/20'} text-white border border-white/20`}
                onClick={() => setSavedOnly(!savedOnly)}
              >
                {savedOnly ? <FaBookmark className="h-4 w-4" /> : <FaRegBookmark className="h-4 w-4" />}
                <span>{savedOnly ? 'Saved Only' : 'Show Saved'}</span>
              </Button>
              
              <Button 
                variant="outline" 
                className="h-9 gap-1 bg-white/10 hover:bg-white/20 text-white border border-white/20"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FaFilter className="h-4 w-4" />
                <span>Filters</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Monitoring Dashboard */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FaBell className="h-5 w-5 text-blue-500" />
            Live Safety Insights Dashboard
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaClock className="h-4 w-4" />
              {currentTime.toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Real-time Controls */}
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg mb-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={toggleLiveMode}
              className={`gap-2 ${isLiveMode ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
            >
              {isLiveMode ? <FaStop className="h-4 w-4" /> : <FaPlay className="h-4 w-4" />}
              {isLiveMode ? 'Stop Live Mode' : 'Start Live Mode'}
            </Button>
            
            <Button
              onClick={toggleAutoRefresh}
              variant="outline"
              className={`gap-2 ${isAutoRefresh ? 'bg-blue-50 border-blue-200' : ''}`}
            >
              <FaSyncAlt className={`h-4 w-4 ${isAutoRefresh ? 'animate-spin' : ''}`} />
              Auto Refresh
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <Button onClick={exportInsightsData} variant="outline" size="sm" className="gap-2">
              <FaDownload className="h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <FaCog className="h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Real-time Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100">
                <FaEye className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Views</p>
                <p className="text-2xl font-bold">{realTimeStats.totalViews.toLocaleString()}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-100">
                <FaUser className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Users</p>
                <p className="text-2xl font-bold">{realTimeStats.activeUsers}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-purple-100">
                <FaLightbulb className="h-5 w-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600">New Articles</p>
                <p className="text-2xl font-bold">{realTimeStats.newArticles}</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-orange-100">
                <FaArrowUp className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Trending</p>
                <p className="text-2xl font-bold">{realTimeStats.trendingCount}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Live Insights Feed */}
        {isLiveMode && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaBell className="h-5 w-5 text-red-500" />
                  Live Insights Feed
                  {liveInsights.length > 0 && (
                    <Badge variant="secondary">{liveInsights.length}</Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {liveInsights.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <FaBell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No live insights yet. Start live mode to see real-time updates.</p>
                    </div>
                  ) : (
                    <AnimatePresence>
                      {liveInsights.map((insight) => (
                        <motion.div
                          key={insight.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          className={`p-3 rounded-lg border-l-4 ${
                            insight.priority === 'high' ? 'border-red-500 bg-red-50' :
                            insight.priority === 'medium' ? 'border-orange-500 bg-orange-50' :
                            'border-blue-500 bg-blue-50'
                          }`}
                        >
                          <h4 className="font-medium text-sm">{insight.title}</h4>
                          <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                            <span>{insight.timestamp.toLocaleTimeString()}</span>
                            <span>{insight.views} views</span>
                            <Badge variant="outline" className="text-xs">
                              {insight.priority}
                            </Badge>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
                {liveInsights.length > 0 && (
                  <Button 
                    onClick={clearLiveInsights} 
                    variant="outline" 
                    size="sm" 
                    className="w-full mt-3"
                  >
                    Clear All
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card className="p-4">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaArrowUp className="h-5 w-5 text-green-500" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {trendingTopics.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <FaArrowUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No trending topics yet.</p>
                    </div>
                  ) : (
                    trendingTopics.map((topic, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-sm">{topic.name}</h4>
                          <p className="text-xs text-gray-500">
                            {topic.timestamp.toLocaleTimeString()}
                          </p>
                        </div>
                        <Badge variant="secondary">
                          {topic.count} mentions
                        </Badge>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </motion.div>
      
      {/* Search and Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-col md:flex-row justify-between gap-4 mb-6"
      >
        <div className="relative w-full md:w-auto md:flex-1 max-w-md">
          <motion.div
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <Input
              type="text"
              placeholder="Search child safety articles..."
              className="pl-10 w-full border-0 shadow-md bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </motion.div>
          <FaSearch className="absolute left-3 top-3 text-muted-foreground" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap items-center gap-2"
        >
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <div className="flex rounded-md overflow-hidden border bg-card/50 backdrop-blur-sm">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-9 rounded-none ${sortBy === 'relevance' ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-400 font-medium' : ''}`}
              onClick={() => setSortBy('relevance')}
            >
              Relevance
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-9 rounded-none ${sortBy === 'date' ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-400 font-medium' : ''}`}
              onClick={() => setSortBy('date')}
            >
              Latest
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={`h-9 rounded-none ${sortBy === 'readTime' ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-400 font-medium' : ''}`}
              onClick={() => setSortBy('readTime')}
            >
              Quick Reads
            </Button>
          </div>
        </motion.div>
      </motion.div>
      
      {/* Categories */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="flex overflow-x-auto pb-2 gap-2"
      >
        {categories.map((category, idx) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + (idx * 0.05) }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="sm"
                className={`whitespace-nowrap flex items-center gap-1.5 shadow-sm ${
                  activeCategory === category.id 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 hover:from-blue-600 hover:to-purple-600' 
                    : 'border bg-card/50 backdrop-blur-sm'
                }`}
                onClick={() => {
                  setActiveCategory(category.id);
                  setCurrentPage(1);
                }}
              >
                {Icon && <Icon className="h-4 w-4" />}
                {category.name}
              </Button>
            </motion.div>
          );
        })}
      </motion.div>
      
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 relative mb-8">
            <div className="absolute inset-0 rounded-full border-t-2 border-blue-500 animate-spin"></div>
            <div className="absolute inset-3 rounded-full border-t-2 border-purple-500 animate-spin-slow"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <FaShieldAlt className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h3 className="text-xl font-medium mb-2">Loading Safety Insights</h3>
          <p className="text-muted-foreground text-center max-w-md">
            Our experts are curating the most relevant child safety information for you...
          </p>
        </div>
      ) : (
        <>
          {/* Results summary */}
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">
              {filteredArticles.length === 0 ? 'No articles found' : (
                activeCategory === 'all' 
                  ? 'All Safety Articles' 
                  : `${categories.find(c => c.id === activeCategory)?.name} Articles`
              )}
            </h2>
            <p className="text-sm text-muted-foreground">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'result' : 'results'}
            </p>
          </div>
          
          {filteredArticles.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="text-center py-12 border rounded-xl bg-muted/10"
            >
              <FaSearch className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-medium mb-2">No articles found</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                We couldn't find any safety articles matching your search criteria. 
                Try adjusting your filters or search terms.
              </p>
              <Button 
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                  setSavedOnly(false);
                }}
              >
                Reset Filters
              </Button>
            </motion.div>
          ) : (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6"
            >
              {currentArticles.map((article, index) => (
                <motion.div 
                  key={article.id} 
                  variants={itemVariants}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group bg-gradient-to-br from-white/95 to-white/80 dark:from-gray-900/70 dark:to-gray-800/60 backdrop-blur-sm">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Badge className={`
                            ${article.category === 'safety' ? 'bg-red-500 hover:bg-red-600' : 
                              article.category === 'health' ? 'bg-green-500 hover:bg-green-600' : 
                              article.category === 'education' ? 'bg-blue-500 hover:bg-blue-600' : 
                              article.category === 'nutrition' ? 'bg-orange-500 hover:bg-orange-600' : 
                              article.category === 'development' ? 'bg-purple-500 hover:bg-purple-600' : 
                              article.category === 'digital' ? 'bg-cyan-500 hover:bg-cyan-600' : 
                              'bg-gray-500 hover:bg-gray-600'} 
                            hover:cursor-pointer text-white font-medium`}
                            onClick={() => {
                              setActiveCategory(article.category);
                              setCurrentPage(1);
                            }}
                          >
                            {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                          </Badge>
                        </motion.div>
                        <Badge variant="outline" className="bg-black/50 text-white border-none">
                          {article.readTime} min read
                        </Badge>
                      </div>
                      <motion.button 
                        className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => toggleSaved(article.id, e)}
                      >
                        {article.saved 
                          ? <FaBookmark className="h-4 w-4 text-amber-400" /> 
                          : <FaRegBookmark className="h-4 w-4" />
                        }
                      </motion.button>
                    </div>
                    
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                        <span>{formatDate(article.date)}</span>
                        <span>•</span>
                        <span>{article.source}</span>
                      </div>
                      <CardTitle className="line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="pb-0">
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {article.summary}
                      </p>
                      
                      <div className="mt-3 flex items-center gap-1">
                        <div className="flex-shrink-0">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 text-xs">
                              {article.author.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="text-xs flex-1 min-w-0">
                          <p className="font-medium truncate">{article.author}</p>
                          <p className="text-muted-foreground truncate">{article.authorCredentials}, {article.authorSpecialty}</p>
                        </div>
                        <div className="flex-shrink-0">
                          <Badge variant="outline" className="bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800 font-medium">
                            {article.relevance}% Match
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                    
                    <CardFooter className="pt-4 flex justify-between mt-3">
                      <div className="flex text-xs text-muted-foreground gap-3">
                        <div className="flex items-center gap-1">
                          <FaEye className="h-3 w-3" /> {article.metrics.views}
                        </div>
                        <div className="flex items-center gap-1">
                          <FaBookmark className="h-3 w-3" /> {article.metrics.saves}
                        </div>
                        <div className="flex items-center gap-1">
                          <FaShareAlt className="h-3 w-3" /> {article.metrics.shares}
                        </div>
                      </div>
                      <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.95 }}>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="gap-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                          onClick={() => viewArticle(article)}
                        >
                          Read <FaArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </motion.div>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
          
          {/* Pagination */}
          {filteredArticles.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="flex justify-center mt-8 mb-4"
            >
              <div className="flex gap-1 border rounded-lg p-1 shadow bg-card/50 backdrop-blur-sm">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={currentPage === 1}
                  className={`w-9 h-9 flex items-center justify-center rounded ${
                    currentPage === 1 
                      ? 'text-muted-foreground cursor-not-allowed' 
                    : 'hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  }`}
                  onClick={() => setCurrentPage(page => Math.max(1, page - 1))}
                >
                  <FaChevronLeft className="h-4 w-4" />
                </motion.button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => {
                  const visiblePageNumbers = 5;
                  const halfVisible = Math.floor(visiblePageNumbers / 2);
                  
                  let startPage = Math.max(currentPage - halfVisible, 1);
                  let endPage = Math.min(startPage + visiblePageNumbers - 1, totalPages);
                  
                  if (endPage - startPage + 1 < visiblePageNumbers) {
                    startPage = Math.max(endPage - visiblePageNumbers + 1, 1);
                  }
                  
                  if (page >= startPage && page <= endPage) {
                    return (
                      <motion.button
                        key={page}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-9 h-9 flex items-center justify-center rounded ${
                          currentPage === page 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                            : 'hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        }`}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </motion.button>
                    );
                  }
                  
                  if ((page === startPage - 1 && page > 1) || (page === endPage + 1 && page < totalPages)) {
                    return (
                      <span key={page} className="w-9 h-9 flex items-center justify-center text-muted-foreground">
                        ...
                      </span>
                    );
                  }
                  
                  return null;
                })}
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={currentPage === totalPages}
                  className={`w-9 h-9 flex items-center justify-center rounded ${
                    currentPage === totalPages 
                      ? 'text-muted-foreground cursor-not-allowed' 
                    : 'hover:bg-blue-100 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  }`}
                  onClick={() => setCurrentPage(page => Math.min(totalPages, page + 1))}
                >
                  <FaChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </>
      )}
      
      {/* Article View Dialog */}
      {selectedArticle && (
        <Dialog open={!!selectedArticle} onOpenChange={() => closeArticleView()}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex justify-between items-start mb-2">
                <Badge className={`bg-${selectedArticle.category === 'safety' ? 'red' : selectedArticle.category === 'health' ? 'green' : selectedArticle.category === 'education' ? 'blue' : selectedArticle.category === 'nutrition' ? 'orange' : selectedArticle.category === 'development' ? 'purple' : selectedArticle.category === 'digital' ? 'cyan' : 'gray'}-500 text-white`}>
                  {selectedArticle.category.charAt(0).toUpperCase() + selectedArticle.category.slice(1)}
                </Badge>
                <Badge variant="outline">
                  {selectedArticle.relevance}% Match
                </Badge>
              </div>
              
              <DialogTitle className="text-2xl mb-1">{selectedArticle.title}</DialogTitle>
              
              <div className="flex items-center gap-3 mt-3">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {selectedArticle.author.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedArticle.author}, {selectedArticle.authorCredentials}</p>
                  <p className="text-sm text-muted-foreground">{selectedArticle.authorSpecialty}</p>
                </div>
              </div>
            </DialogHeader>
            
            <div className="mt-2 mb-6">
              <img 
                src={selectedArticle.image} 
                alt={selectedArticle.title} 
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
            
            <div className="space-y-4">
              <p className="font-medium text-lg">Summary</p>
              <p>{selectedArticle.summary}</p>
              
              <div className="flex justify-between mt-6 pt-6 border-t">
                <div className="flex gap-2">
                  <Button onClick={() => toggleSaved(selectedArticle.id)} variant="outline" className="gap-2">
                    {selectedArticle.saved ? <FaBookmark className="h-4 w-4" /> : <FaRegBookmark className="h-4 w-4" />}
                    {selectedArticle.saved ? "Saved" : "Save"}
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <FaShareAlt className="h-4 w-4" />
                    Share
                  </Button>
                </div>
                <Button className="gap-2" asChild>
                  <a href={selectedArticle.sourceUrl} target="_blank" rel="noopener noreferrer">
                    Read Full Article <FaExternalLinkAlt className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </motion.div>
  );
};

export default ChildSafetyInsights;
