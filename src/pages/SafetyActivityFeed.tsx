import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBookmark, FaRegBookmark, FaShare, FaThumbsUp, FaRegThumbsUp, FaComment, FaChild, FaShieldAlt, FaHeartbeat, FaHome, FaSchool, FaEye, FaClock, FaMapMarkerAlt, FaPlay, FaPause, FaStop, FaSyncAlt, FaDownload, FaBell, FaCog, FaHistory, FaArrowUp, FaUser, FaWifi, FaSignal, FaBatteryFull, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

// Define types for our data
interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  publishDate: Date;
  readTime: number;
  category: string;
  tags: string[];
  imageUrl: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  isSaved: boolean;
  relevanceScore: number;
}

interface UserPreference {
  category: string;
  weight: number;
}

// Mock user preferences for child safety
const userPreferences: UserPreference[] = [
  { category: 'safety', weight: 0.9 },
  { category: 'health', weight: 0.8 },
  { category: 'education', weight: 0.7 },
  { category: 'development', weight: 0.6 },
  { category: 'digital-safety', weight: 0.5 }
];

// Mock function to generate child safety articles
const generateArticles = (count: number): Article[] => {
  const categories = ['safety', 'health', 'education', 'development', 'digital-safety', 'emergency-prep'];
  const tags = [
    'child-safety', 'parenting-tips', 'home-safety', 'school-safety', 'online-safety',
    'first-aid', 'emergency-prep', 'child-development', 'health-monitoring', 'safety-tools',
    'prevention', 'safety-guidelines', 'family-safety', 'child-protection', 'safety-education'
  ];
  
  const articles: Article[] = [];
  
  for (let i = 0; i < count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const relevanceScore = userPreferences.find(pref => pref.category === category)?.weight || 0.3;
    
    const randomTags = [];
    const numTags = Math.floor(Math.random() * 4) + 1; // 1-4 tags
    for (let j = 0; j < numTags; j++) {
      const tag = tags[Math.floor(Math.random() * tags.length)];
      if (!randomTags.includes(tag)) {
        randomTags.push(tag);
      }
    }
    
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - Math.floor(Math.random() * 30));
    
    articles.push({
      id: `article-${i}`,
      title: getArticleTitle(category),
      summary: getArticleSummary(category),
      content: getArticleContent(category),
      author: getRandomAuthor(),
      publishDate: pastDate,
      readTime: Math.floor(Math.random() * 20) + 3, // 3-22 minutes
      category,
      tags: randomTags,
      imageUrl: `/images/safety-articles/${category}-${Math.floor(Math.random() * 5) + 1}.jpg`,
      likes: Math.floor(Math.random() * 1000),
      comments: Math.floor(Math.random() * 100),
      isLiked: Math.random() > 0.7,
      isSaved: Math.random() > 0.8,
      relevanceScore
    });
  }
  
  // Sort by relevance score
  return articles.sort((a, b) => b.relevanceScore - a.relevanceScore);
};

// Helper functions for generating content
function getArticleTitle(category: string): string {
  const titles = {
    'safety': [
      '10 Essential Child Safety Rules Every Parent Should Know',
      'How to Childproof Your Home: A Complete Room-by-Room Guide',
      'Teaching Children About Stranger Danger: Age-Appropriate Guidelines',
      'Water Safety Tips for Children: Pool, Beach, and Bath Safety',
      'Car Seat Safety: Installation and Usage Guidelines'
    ],
    'health': [
      'Recognizing Signs of Illness in Young Children: A Parent\'s Guide',
      'Child Vaccination Schedule: What Parents Need to Know',
      'Managing Common Childhood Illnesses at Home',
      'When to Seek Medical Attention: Emergency Warning Signs',
      'Building Your Child\'s Immune System Through Nutrition'
    ],
    'education': [
      'Age-Appropriate Learning Activities for Toddlers and Preschoolers',
      'Supporting Your Child\'s Social Development at School',
      'Creating a Positive Learning Environment at Home',
      'Recognizing Learning Disabilities: Early Warning Signs',
      'Balancing Screen Time with Educational Activities'
    ],
    'development': [
      'Child Development Milestones: What to Expect and When',
      'Supporting Your Child\'s Emotional Development',
      'Building Confidence and Self-Esteem in Children',
      'Managing Tantrums and Behavioral Challenges',
      'The Importance of Play in Child Development'
    ],
    'digital-safety': [
      'Internet Safety for Kids: A Comprehensive Parent\'s Guide',
      'Managing Screen Time for Healthy Child Development',
      'Teaching Digital Citizenship to Children',
      'Protecting Your Child\'s Privacy Online',
      'Age-Appropriate Technology Use Guidelines'
    ],
    'emergency-prep': [
      'Creating a Family Emergency Plan: Step-by-Step Guide',
      'Teaching Children Emergency Procedures Safely',
      'Essential First Aid Skills Every Parent Should Know',
      'Preparing Your Child for Natural Disasters',
      'Emergency Contact Information: What Every Family Needs'
    ]
  };
  
  const categoryTitles = titles[category as keyof typeof titles] || titles['safety'];
  return categoryTitles[Math.floor(Math.random() * categoryTitles.length)];
}

function getArticleSummary(category: string): string {
  const summaries = {
    'safety': 'Essential safety guidelines and practical tips to protect your child from common hazards and accidents.',
    'health': 'Expert medical advice on monitoring your child\'s health and recognizing early warning signs.',
    'education': 'Evidence-based educational strategies to support your child\'s learning and development.',
    'development': 'Understanding your child\'s developmental milestones and how to support their growth.',
    'digital-safety': 'Comprehensive guide to keeping your child safe in the digital world.',
    'emergency-prep': 'Essential emergency preparedness strategies to protect your family in crisis situations.'
  };
  
  return summaries[category as keyof typeof summaries] || summaries['safety'];
}

function getArticleContent(category: string): string {
  return `This comprehensive article about ${category} provides evidence-based information, expert insights, and practical advice that you can implement immediately to enhance your child's safety and wellbeing. The content is specifically tailored for parents and caregivers focused on child protection.`;
}

function getRandomAuthor(): string {
  const authors = [
    'Dr. Sarah Johnson',
    'Prof. Michael Chen',
    'Lisa Rodriguez, RN',
    'Dr. David Wilson',
    'Jennifer Brown, MEd',
    'Dr. Robert Taylor',
    'Olivia Smith, LCSW',
    'James Anderson, PhD'
  ];
  
  return authors[Math.floor(Math.random() * authors.length)];
}

// Format date to readable string
function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

const SafetyActivityFeed: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  
  // Real-time monitoring states
  const [isLiveMode, setIsLiveMode] = useState(false);
  const [isAutoRefresh, setIsAutoRefresh] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [liveActivities, setLiveActivities] = useState<any[]>([]);
  const [userActivity, setUserActivity] = useState<any[]>([]);
  const [realTimeStats, setRealTimeStats] = useState({
    totalActivities: 0,
    activeUsers: 0,
    newPosts: 0,
    engagementRate: 0
  });
  const [deviceStatus, setDeviceStatus] = useState({
    battery: 92,
    signal: 'strong',
    wifi: true,
    lastSync: new Date()
  });
  const [notificationSettings, setNotificationSettings] = useState({
    newActivities: true,
    userInteractions: true,
    safetyAlerts: true,
    soundEnabled: true
  });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const [expandedArticle, setExpandedArticle] = useState<Article | null>(null);
  
  // Real-time monitoring effects
  useEffect(() => {
    // Update current time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Real-time activity simulation
    if (isLiveMode) {
      intervalRef.current = setInterval(() => {
        // Simulate new activities
        if (Math.random() < 0.4) { // 40% chance every 2 seconds
          const activityTypes = ['new_post', 'comment', 'like', 'share', 'safety_alert'];
          const randomType = activityTypes[Math.floor(Math.random() * activityTypes.length)];
          
          const newActivity = {
            id: Date.now(),
            type: randomType,
            user: `User${Math.floor(Math.random() * 100)}`,
            message: `${randomType.replace('_', ' ').toUpperCase()}: New child safety activity`,
            timestamp: new Date(),
            category: ['safety', 'health', 'education', 'digital-safety'][Math.floor(Math.random() * 4)],
            engagement: Math.floor(Math.random() * 50)
          };
          
          setLiveActivities(prev => [newActivity, ...prev.slice(0, 19)]); // Keep last 20 activities
          
          // Update stats
          setRealTimeStats(prev => ({
            ...prev,
            totalActivities: prev.totalActivities + 1,
            newPosts: randomType === 'new_post' ? prev.newPosts + 1 : prev.newPosts,
            engagementRate: Math.min(100, prev.engagementRate + 0.5)
          }));
        }

        // Update user activity
        if (Math.random() < 0.2) { // 20% chance every 2 seconds
          const userActions = ['viewed article', 'liked post', 'shared content', 'commented', 'bookmarked'];
          const randomAction = userActions[Math.floor(Math.random() * userActions.length)];
          
          setUserActivity(prev => [{
            id: Date.now(),
            action: randomAction,
            timestamp: new Date(),
            article: `Article ${Math.floor(Math.random() * 100)}`
          }, ...prev.slice(0, 9)]); // Keep last 10 user activities
        }

        // Update device status
        setDeviceStatus(prev => ({
          ...prev,
          battery: Math.max(0, prev.battery - 0.05),
          lastSync: new Date()
        }));
      }, 2000);
    }

    // Auto-refresh articles
    if (isAutoRefresh) {
      refreshIntervalRef.current = setInterval(() => {
        const newArticles = generateArticles(30);
        setArticles(prev => [...newArticles.slice(0, 2), ...prev.slice(0, 8)]); // Add 2 new, keep 8 old
      }, 15000); // Refresh every 15 seconds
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

  // Simulate API call to get articles
  useEffect(() => {
    setIsLoading(true);
    // Simulate network delay
    const timer = setTimeout(() => {
      const newArticles = generateArticles(30);
      setArticles(newArticles);
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);
  
  // Filter articles based on category and search
  const filteredArticles = articles.filter(article => {
    const matchesCategory = activeCategory ? article.category === activeCategory : true;
    const matchesSearch = searchQuery
      ? article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;
    
    return matchesCategory && matchesSearch;
  });
  
  // Pagination
  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage);
  const displayedArticles = filteredArticles.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  
  // Handle toggle like
  const handleToggleLike = (id: string) => {
    setArticles(prevArticles => 
      prevArticles.map(article => 
        article.id === id 
          ? { 
              ...article, 
              isLiked: !article.isLiked, 
              likes: article.isLiked ? article.likes - 1 : article.likes + 1 
            } 
          : article
      )
    );
  };
  
  // Handle toggle save
  const handleToggleSave = (id: string) => {
    setArticles(prevArticles => 
      prevArticles.map(article => 
        article.id === id 
          ? { ...article, isSaved: !article.isSaved } 
          : article
      )
    );
  };
  
  // Handle article click
  const handleArticleClick = (article: Article) => {
    setExpandedArticle(article);
  };
  
  // Handle category click
  const handleCategoryClick = (category: string) => {
    setActiveCategory(category === activeCategory ? null : category);
    setPage(1); // Reset to first page when changing category
  };

  // Real-time monitoring functions
  const toggleLiveMode = () => {
    setIsLiveMode(!isLiveMode);
    if (!isLiveMode) {
      // Initialize with sample data
      setLiveActivities([
        {
          id: 1,
          type: 'new_post',
          user: 'SafetyExpert',
          message: 'NEW POST: Essential playground safety tips',
          timestamp: new Date(Date.now() - 120000),
          category: 'safety',
          engagement: 25
        }
      ]);
      setRealTimeStats({
        totalActivities: 156,
        activeUsers: 23,
        newPosts: 8,
        engagementRate: 78.5
      });
    }
  };

  const toggleAutoRefresh = () => {
    setIsAutoRefresh(!isAutoRefresh);
  };

  const clearLiveActivities = () => {
    setLiveActivities([]);
    setUserActivity([]);
  };

  const exportActivityData = () => {
    const data = {
      liveActivities,
      userActivity,
      realTimeStats,
      deviceStatus,
      notificationSettings,
      exportDate: new Date()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `safety-activity-feed-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateNotificationSettings = (setting: string, value: boolean) => {
    setNotificationSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  // Get category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'safety': return <FaShieldAlt className="h-4 w-4" />;
      case 'health': return <FaHeartbeat className="h-4 w-4" />;
      case 'education': return <FaSchool className="h-4 w-4" />;
      case 'development': return <FaChild className="h-4 w-4" />;
      case 'digital-safety': return <FaEye className="h-4 w-4" />;
      case 'emergency-prep': return <FaHome className="h-4 w-4" />;
      default: return <FaShieldAlt className="h-4 w-4" />;
    }
  };

  // Get category color
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'safety': return 'bg-red-100 text-red-800';
      case 'health': return 'bg-green-100 text-green-800';
      case 'education': return 'bg-blue-100 text-blue-800';
      case 'development': return 'bg-purple-100 text-purple-800';
      case 'digital-safety': return 'bg-cyan-100 text-cyan-800';
      case 'emergency-prep': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen p-6">
        <div className="flex items-center gap-3 mb-6">
          <FaShieldAlt className="h-8 w-8 text-red-500" />
          <h1 className="text-3xl font-bold">Safety Activity Feed</h1>
        </div>
        <div className="flex justify-center items-center mt-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
        </div>
        <p className="text-center mt-4 text-gray-600">Loading your personalized child safety insights...</p>
      </div>
    );
  }
  
  if (expandedArticle) {
    return (
      <div className="min-h-screen p-6">
        <button 
          onClick={() => setExpandedArticle(null)}
          className="mb-4 text-red-600 hover:text-red-800 flex items-center"
        >
          ← Back to feed
        </button>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold mb-2">{expandedArticle.title}</h1>
          
          <div className="flex items-center mb-4 text-gray-600">
            <span className="mr-4">By {expandedArticle.author}</span>
            <span className="mr-4">|</span>
            <span className="mr-4">{formatDate(expandedArticle.publishDate)}</span>
            <span className="mr-4">|</span>
            <span>{expandedArticle.readTime} min read</span>
          </div>
          
          <div className="flex space-x-2 mb-6">
            <span className={`${getCategoryColor(expandedArticle.category)} text-xs font-semibold px-2.5 py-0.5 rounded flex items-center gap-1`}>
              {getCategoryIcon(expandedArticle.category)}
              {expandedArticle.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </span>
            {expandedArticle.tags.map(tag => (
              <span key={tag} className="bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded">#{tag}</span>
            ))}
          </div>
          
          <div className="mb-6">
            <img 
              src={expandedArticle.imageUrl} 
              alt={expandedArticle.title}
              className="w-full h-64 object-cover rounded-lg"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=Child+Safety+Article';
              }}
            />
          </div>
          
          <div className="prose max-w-none mb-6">
            <p className="font-bold text-lg mb-4">{expandedArticle.summary}</p>
            <p>{expandedArticle.content}</p>
            <p>
              Child safety is a top priority for every parent and caregiver. This comprehensive guide provides 
              evidence-based strategies and practical tips to help you create a safe environment for your child 
              to grow, learn, and thrive.
            </p>
            <h2 className="text-2xl font-bold mt-6 mb-4">Key Safety Takeaways</h2>
            <ul>
              <li>Important safety point related to {expandedArticle.category} and your child's protection</li>
              <li>Evidence-based recommendation that you can implement today</li>
              <li>Long-term benefits you might experience from following this safety advice</li>
              <li>Common safety misconceptions about this topic</li>
            </ul>
            <p>
              Remember, child safety is an ongoing process that requires constant attention and adaptation 
              as your child grows and develops. Stay informed, stay vigilant, and always prioritize your 
              child's wellbeing.
            </p>
          </div>
          
          <div className="flex justify-between items-center border-t pt-4">
            <div className="flex space-x-4">
              <button 
                onClick={() => handleToggleLike(expandedArticle.id)}
                className="flex items-center space-x-1 text-gray-600 hover:text-red-600"
              >
                {expandedArticle.isLiked ? 
                  <FaThumbsUp className="text-red-600" /> : 
                  <FaRegThumbsUp />
                }
                <span>{expandedArticle.likes}</span>
              </button>
              
              <button className="flex items-center space-x-1 text-gray-600 hover:text-red-600">
                <FaComment />
                <span>{expandedArticle.comments}</span>
              </button>
            </div>
            
            <div className="flex space-x-4">
              <button 
                onClick={() => handleToggleSave(expandedArticle.id)}
                className="flex items-center space-x-1 text-gray-600 hover:text-red-600"
              >
                {expandedArticle.isSaved ? 
                  <FaBookmark className="text-red-600" /> : 
                  <FaRegBookmark />
                }
                <span>Save</span>
              </button>
              
              <button className="flex items-center space-x-1 text-gray-600 hover:text-red-600">
                <FaShare />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen p-6">
      <div className="flex items-center gap-3 mb-6">
        <FaShieldAlt className="h-8 w-8 text-red-500" />
        <h1 className="text-3xl font-bold">Safety Activity Feed</h1>
      </div>

      {/* Real-time Monitoring Dashboard */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <FaBell className="h-5 w-5 text-blue-500" />
            Live Activity Dashboard
          </h2>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaClock className="h-4 w-4" />
              {currentTime.toLocaleTimeString()}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <FaWifi className="h-4 w-4 text-green-500" />
              Connected
            </div>
          </div>
        </div>

        {/* Real-time Controls */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleLiveMode}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium ${
                isLiveMode 
                  ? 'bg-red-500 hover:bg-red-600 text-white' 
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {isLiveMode ? <FaStop className="h-4 w-4" /> : <FaPlay className="h-4 w-4" />}
              {isLiveMode ? 'Stop Live Feed' : 'Start Live Feed'}
            </button>
            
            <button
              onClick={toggleAutoRefresh}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium border ${
                isAutoRefresh 
                  ? 'bg-blue-50 border-blue-200 text-blue-700' 
                  : 'bg-white border-gray-300 text-gray-700'
              }`}
            >
              <FaSyncAlt className={`h-4 w-4 ${isAutoRefresh ? 'animate-spin' : ''}`} />
              Auto Refresh
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <button onClick={exportActivityData} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 text-sm">
              <FaDownload className="h-4 w-4" />
              Export
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 text-sm">
              <FaCog className="h-4 w-4" />
              Settings
            </button>
          </div>
        </div>

        {/* Real-time Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-500">
                <FaHistory className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Activities</p>
                <p className="text-2xl font-bold text-blue-700">{realTimeStats.totalActivities}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-500">
                <FaUser className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Users</p>
                <p className="text-2xl font-bold text-green-700">{realTimeStats.activeUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-purple-500">
                <FaComment className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">New Posts</p>
                <p className="text-2xl font-bold text-purple-700">{realTimeStats.newPosts}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-orange-500">
                <FaArrowUp className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Engagement</p>
                <p className="text-2xl font-bold text-orange-700">{realTimeStats.engagementRate.toFixed(1)}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Activities Feed */}
        {isLiveMode && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <FaBell className="h-5 w-5 text-red-500" />
                  Live Activities
                  {liveActivities.length > 0 && (
                    <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                      {liveActivities.length}
                    </span>
                  )}
                </h3>
                <button
                  onClick={clearLiveActivities}
                  className="text-sm text-red-600 hover:text-red-700"
                >
                  Clear All
                </button>
              </div>
              
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {liveActivities.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <FaBell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No live activities yet. Start live mode to see real-time updates.</p>
                  </div>
                ) : (
                  <AnimatePresence>
                    {liveActivities.map((activity) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`p-3 rounded-lg border-l-4 ${
                          activity.type === 'safety_alert' ? 'border-red-500 bg-red-50' :
                          activity.type === 'new_post' ? 'border-blue-500 bg-blue-50' :
                          'border-green-500 bg-green-50'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          {getCategoryIcon(activity.category)}
                          <h4 className="font-medium text-sm">{activity.user}</h4>
                          <span className="text-xs text-gray-500">
                            {activity.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{activity.message}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
                          <span>{activity.engagement} interactions</span>
                          <span className="capitalize">{activity.category}</span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold flex items-center gap-2 mb-4">
                <FaUser className="h-5 w-5 text-green-500" />
                Your Activity
              </h3>
              
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {userActivity.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <FaUser className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No user activity yet.</p>
                  </div>
                ) : (
                  userActivity.map((activity) => (
                    <div key={activity.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{activity.action}</p>
                        <span className="text-xs text-gray-500">
                          {activity.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{activity.article}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Device Status */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg mt-4">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <FaBatteryFull className="h-4 w-4 text-green-500" />
              <span>{deviceStatus.battery.toFixed(0)}%</span>
            </div>
            <div className="flex items-center gap-1">
              <FaSignal className="h-4 w-4 text-green-500" />
              <span>{deviceStatus.signal}</span>
            </div>
            <div className="flex items-center gap-1">
              <FaWifi className="h-4 w-4 text-green-500" />
              <span>Connected</span>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            Last sync: {deviceStatus.lastSync.toLocaleTimeString()}
          </div>
        </div>
      </motion.div>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-3/4">
          {/* Search Box */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search safety insights..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1); // Reset to first page when searching
              }}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            />
          </div>
          
          {/* Articles List */}
          {displayedArticles.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <p className="text-lg text-gray-600">No safety articles found matching your criteria.</p>
              <button 
                onClick={() => {
                  setActiveCategory(null);
                  setSearchQuery('');
                }}
                className="mt-3 text-red-600 hover:text-red-800"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {displayedArticles.map(article => (
                <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="md:flex">
                    <div className="md:flex-shrink-0 h-48 md:h-full md:w-48">
                      <img 
                        className="h-full w-full object-cover" 
                        src={article.imageUrl}
                        alt={article.title}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=Child+Safety+Insight';
                        }}
                      />
                    </div>
                    <div className="p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <div>
                            <span className={`${getCategoryColor(article.category)} text-xs font-semibold mr-2 px-2.5 py-0.5 rounded flex items-center gap-1`}>
                              {getCategoryIcon(article.category)}
                              {article.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                            </span>
                            {article.relevanceScore > 0.7 && (
                              <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                Recommended for you
                              </span>
                            )}
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleSave(article.id);
                            }}
                          >
                            {article.isSaved ? 
                              <FaBookmark className="text-red-600" /> : 
                              <FaRegBookmark className="text-gray-400 hover:text-gray-600" />
                            }
                          </button>
                        </div>
                        
                        <button 
                          className="mt-2 text-left"
                          onClick={() => handleArticleClick(article)}
                        >
                          <h2 className="text-xl font-semibold text-gray-900 hover:text-red-600">{article.title}</h2>
                        </button>
                        
                        <p className="mt-2 text-gray-600">{article.summary}</p>
                        
                        <div className="mt-2 flex flex-wrap">
                          {article.tags.map(tag => (
                            <span key={tag} className="mr-2 mb-2 text-xs text-gray-500">#{tag}</span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm text-gray-500">
                            <span>{article.author}</span>
                            <span className="mx-2">·</span>
                            <span>{formatDate(article.publishDate)}</span>
                            <span className="mx-2">·</span>
                            <span>{article.readTime} min read</span>
                          </div>
                          
                          <div className="flex space-x-3">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleLike(article.id);
                              }}
                              className="flex items-center space-x-1"
                            >
                              {article.isLiked ? 
                                <FaThumbsUp className="text-red-600" /> : 
                                <FaRegThumbsUp className="text-gray-400 hover:text-gray-600" />
                              }
                              <span className="text-sm text-gray-500">{article.likes}</span>
                            </button>
                            
                            <div className="flex items-center space-x-1">
                              <FaComment className="text-gray-400" />
                              <span className="text-sm text-gray-500">{article.comments}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* Pagination */}
          {filteredArticles.length > 0 && (
            <div className="flex justify-center mt-8">
              <nav className="flex items-center space-x-2">
                <button
                  onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className={`px-3 py-1 rounded-md ${
                    page === 1 
                      ? 'text-gray-400 cursor-not-allowed' 
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Previous
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`px-3 py-1 rounded-md ${
                      pageNum === page
                        ? 'bg-red-600 text-white'
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                
                <button
                  onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={page === totalPages}
                  className={`px-3 py-1 rounded-md ${
                    page === totalPages
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Next
                </button>
              </nav>
            </div>
          )}
        </div>
        
        {/* Sidebar */}
        <div className="md:w-1/4">
          {/* Categories */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <h2 className="text-lg font-semibold mb-3">Safety Categories</h2>
            <div className="space-y-2">
              {['safety', 'health', 'education', 'development', 'digital-safety', 'emergency-prep'].map(category => (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`block w-full text-left px-3 py-2 rounded-md transition-colors flex items-center gap-2 ${
                    activeCategory === category
                      ? 'bg-red-100 text-red-800'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {getCategoryIcon(category)}
                  {category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </button>
              ))}
            </div>
          </div>
          
          {/* Your Safety Focus */}
          <div className="bg-white rounded-lg shadow-md p-4 mb-6">
            <h2 className="text-lg font-semibold mb-3">Your Safety Focus</h2>
            <div className="space-y-3">
              {userPreferences.map(pref => (
                <div key={pref.category} className="flex items-center justify-between">
                  <span className="text-gray-700">
                    {pref.category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </span>
                  <div className="w-24 bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-red-600 h-2.5 rounded-full" 
                      style={{ width: `${pref.weight * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 text-sm text-red-600 hover:text-red-800">
              Update your preferences
            </button>
          </div>
          
          {/* Trending Safety Topics */}
          <div className="bg-white rounded-lg shadow-md p-4">
            <h2 className="text-lg font-semibold mb-3">Trending Safety Topics</h2>
            <div className="space-y-2">
              <div className="text-sm text-gray-500 hover:text-red-600 cursor-pointer">#Childproofing</div>
              <div className="text-sm text-gray-500 hover:text-red-600 cursor-pointer">#OnlineSafety</div>
              <div className="text-sm text-gray-500 hover:text-red-600 cursor-pointer">#EmergencyPrep</div>
              <div className="text-sm text-gray-500 hover:text-red-600 cursor-pointer">#FirstAid</div>
              <div className="text-sm text-gray-500 hover:text-red-600 cursor-pointer">#SafetyGear</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyActivityFeed;
