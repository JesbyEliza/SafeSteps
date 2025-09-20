import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, User, Home, School, Activity, Heart, Clock, Users, 
  PlayCircle, BarChart3, AlertTriangle, CheckCircle, Star,
  Camera, Mic, Phone, MapPin, Wifi, Battery, Zap, Eye, Lock,
  Target, TrendingUp, Award, Calendar, BookOpen, Gamepad2,
  Trophy, Medal, Crown, Gem, Sparkles, Flame, Zap as ZapIcon,
  Plus, Edit, Trash2, Bell, BellOff, Timer, Sunrise, Sunset,
  Dumbbell, Bike, Waves, Mountain, StretchHorizontal,
  Brain, Bot, Cpu, Settings, MessageSquare, Video, FileText,
  Smartphone, BarChart2, AlertTriangle as AlertTriangleIcon,
  Eye as EyeIcon, BookOpen as BookOpenIcon, Lightbulb, Code,
  Mic as MicIcon, Volume2, VolumeX, Headphones, Speaker,
  Video as VideoIcon, Play, Pause, RotateCcw, Maximize,
  Send, Smile, Frown, ThumbsUp, ThumbsDown, Download, Share2,
  RefreshCw, Filter, Search, Calendar as CalendarIcon,
  Monitor, Smartphone as SmartphoneIcon, Tablet, Laptop, Tv,
  PauseCircle, PlayCircle as PlayCircleIcon, StopCircle, RotateCcw as RotateCcwIcon,
  GraduationCap, PenTool, Calculator, Globe, Microscope, Palette, Music,
  TreePine, Sun, Cloud, Wind, Droplets, Thermometer, Compass, Map,
  Moon, Bed, Pillow, Zzz, Activity as ActivityIcon, Heart as HeartIcon,
  PhoneCall, Mail, MessageCircle, UserPlus, UserMinus, Edit3, Trash,
  FileText as FileTextIcon, CheckSquare, AlertCircle, Info,
  Flag, AlertTriangle as AlertTriangleIcon2, FilePlus, Upload, Download as DownloadIcon,
  BookOpen as BookOpenIcon2, Video as VideoIcon2, Headphones as HeadphonesIcon, 
  PlayCircle as PlayCircleIcon2, Award as AwardIcon, Target as TargetIcon
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Animation variants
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
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

// Mock data for safety education
const educationModules = [
  {
    id: 1,
    title: "Stranger Danger Awareness",
    description: "Learn how to identify and avoid potentially dangerous strangers",
    category: "Personal Safety",
    ageGroup: "5-12",
    duration: "15 minutes",
    difficulty: "Beginner",
    progress: 0,
    isCompleted: false,
    icon: User,
    color: "text-red-500",
    bgColor: "bg-red-50",
    lessons: [
      "What is a stranger?",
      "Safe vs. unsafe situations",
      "What to do if approached",
      "Trusted adults to contact"
    ]
  },
  {
    id: 2,
    title: "Online Safety Basics",
    description: "Essential internet safety rules for children",
    category: "Digital Safety",
    ageGroup: "8-15",
    duration: "20 minutes",
    difficulty: "Intermediate",
    progress: 25,
    isCompleted: false,
    icon: Monitor,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    lessons: [
      "Personal information protection",
      "Safe websites and apps",
      "Cyberbullying awareness",
      "Reporting online concerns"
    ]
  },
  {
    id: 3,
    title: "Emergency Preparedness",
    description: "What to do in emergency situations",
    category: "Emergency Safety",
    ageGroup: "6-14",
    duration: "25 minutes",
    difficulty: "Intermediate",
    progress: 50,
    isCompleted: false,
    icon: AlertTriangle,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    lessons: [
      "Emergency contact numbers",
      "Fire safety procedures",
      "Natural disaster preparedness",
      "First aid basics"
    ]
  },
  {
    id: 4,
    title: "Bullying Prevention",
    description: "Understanding and preventing bullying behavior",
    category: "Social Safety",
    ageGroup: "7-16",
    duration: "18 minutes",
    difficulty: "Beginner",
    progress: 75,
    isCompleted: false,
    icon: Users,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    lessons: [
      "Types of bullying",
      "How to respond to bullying",
      "Being an upstander",
      "Getting help from adults"
    ]
  },
  {
    id: 5,
    title: "Home Safety Rules",
    description: "Staying safe in and around the home",
    category: "Home Safety",
    ageGroup: "4-10",
    duration: "12 minutes",
    difficulty: "Beginner",
    progress: 100,
    isCompleted: true,
    icon: Home,
    color: "text-green-500",
    bgColor: "bg-green-50",
    lessons: [
      "Kitchen safety",
      "Bathroom safety",
      "Outdoor safety",
      "Emergency procedures"
    ]
  }
];

const safetyVideos = [
  {
    id: 1,
    title: "Stranger Danger Song",
    duration: "3:45",
    views: "2.5M",
    thumbnail: "🎵",
    category: "Personal Safety",
    ageGroup: "3-8"
  },
  {
    id: 2,
    title: "Internet Safety for Kids",
    duration: "8:30",
    views: "1.8M",
    thumbnail: "💻",
    category: "Digital Safety",
    ageGroup: "8-12"
  },
  {
    id: 3,
    title: "Fire Safety at Home",
    duration: "6:15",
    views: "1.2M",
    thumbnail: "🔥",
    category: "Home Safety",
    ageGroup: "5-10"
  },
  {
    id: 4,
    title: "What to do in an Emergency",
    duration: "10:20",
    views: "950K",
    thumbnail: "🚨",
    category: "Emergency Safety",
    ageGroup: "6-14"
  }
];

const safetyGames = [
  {
    id: 1,
    title: "Safety Scavenger Hunt",
    description: "Find safety items around the house",
    category: "Home Safety",
    ageGroup: "5-10",
    difficulty: "Easy",
    icon: Search,
    color: "text-green-500",
    bgColor: "bg-green-50"
  },
  {
    id: 2,
    title: "Emergency Number Quiz",
    description: "Test your knowledge of emergency contacts",
    category: "Emergency Safety",
    ageGroup: "6-12",
    difficulty: "Medium",
    icon: Phone,
    color: "text-red-500",
    bgColor: "bg-red-50"
  },
  {
    id: 3,
    title: "Safe vs. Unsafe Scenarios",
    description: "Identify safe and unsafe situations",
    category: "Personal Safety",
    ageGroup: "7-14",
    difficulty: "Medium",
    icon: CheckCircle,
    color: "text-blue-500",
    bgColor: "bg-blue-50"
  }
];

const ChildSafetyEducation = () => {
  const [activeTab, setActiveTab] = useState("modules");
  const [selectedModule, setSelectedModule] = useState(null);
  const [completedModules, setCompletedModules] = useState(0);

  useEffect(() => {
    const completed = educationModules.filter(module => module.isCompleted).length;
    setCompletedModules(completed);
  }, []);

  const startModule = (moduleId: number) => {
    setSelectedModule(moduleId);
    // In a real app, this would start the educational module
    console.log(`Starting module ${moduleId}`);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-100';
      case 'Intermediate': return 'text-yellow-600 bg-yellow-100';
      case 'Advanced': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getAgeGroupColor = (ageGroup: string) => {
    if (ageGroup.includes('3-8')) return 'text-pink-500';
    if (ageGroup.includes('5-10')) return 'text-blue-500';
    if (ageGroup.includes('6-12')) return 'text-green-500';
    if (ageGroup.includes('8-15')) return 'text-purple-500';
    return 'text-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        {/* Header */}
        <motion.div 
          className="relative rounded-2xl overflow-hidden mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 dark:from-red-950/30 dark:to-orange-950/30 backdrop-blur-sm"></div>
          <div className="relative p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-sm font-medium">
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Education
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <BookOpenIcon2 className="h-8 w-8 text-red-500" />
                  Safety Education
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Interactive learning modules, videos, and games to teach children 
                  important safety skills and knowledge in an engaging way.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">{completedModules}</div>
                  <p className="text-sm text-muted-foreground">modules completed</p>
                </div>
                
                <div className="w-32">
                  <Progress value={(completedModules / educationModules.length) * 100} className="h-2" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Learning Modules</CardTitle>
                <BookOpenIcon2 className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{educationModules.length}</div>
                <p className="text-xs text-muted-foreground">
                  educational modules
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Safety Videos</CardTitle>
                <VideoIcon2 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{safetyVideos.length}</div>
                <p className="text-xs text-muted-foreground">
                  educational videos
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Interactive Games</CardTitle>
                <Gamepad2 className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{safetyGames.length}</div>
                <p className="text-xs text-muted-foreground">
                  safety games
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Learning Progress</CardTitle>
                <TargetIcon className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round((completedModules / educationModules.length) * 100)}%
                </div>
                <p className="text-xs text-muted-foreground">
                  completion rate
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="modules">Learning Modules</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="games">Games</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="modules" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {educationModules.map((module) => (
                <motion.div key={module.id} variants={itemVariants}>
                  <Card className={`hover:shadow-lg transition-shadow ${module.isCompleted ? 'border-green-200 bg-green-50' : ''}`}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${module.bgColor}`}>
                          <module.icon className={`h-6 w-6 ${module.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{module.title}</CardTitle>
                          <CardDescription>{module.category}</CardDescription>
                        </div>
                        {module.isCompleted && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">{module.description}</p>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span>Age Group:</span>
                          <span className={getAgeGroupColor(module.ageGroup)}>{module.ageGroup}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Duration:</span>
                          <span>{module.duration}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Difficulty:</span>
                          <Badge className={getDifficultyColor(module.difficulty)}>
                            {module.difficulty}
                          </Badge>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{module.progress}%</span>
                        </div>
                        <Progress value={module.progress} className="h-2" />
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold">Lessons:</h4>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {module.lessons.map((lesson, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                              {lesson}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full" 
                        onClick={() => startModule(module.id)}
                        disabled={module.isCompleted}
                      >
                        {module.isCompleted ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Completed
                          </>
                        ) : (
                          <>
                            <PlayCircleIcon2 className="h-4 w-4 mr-2" />
                            Start Module
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="videos" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyVideos.map((video) => (
                <motion.div key={video.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-4xl mb-3">
                        {video.thumbnail}
                      </div>
                      <h3 className="font-semibold text-sm mb-2">{video.title}</h3>
                      <div className="space-y-1 text-xs text-gray-600">
                        <div className="flex justify-between">
                          <span>Duration:</span>
                          <span>{video.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Views:</span>
                          <span>{video.views}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Age:</span>
                          <span className={getAgeGroupColor(video.ageGroup)}>{video.ageGroup}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Category:</span>
                          <span>{video.category}</span>
                        </div>
                      </div>
                      <Button size="sm" className="w-full mt-3">
                        <PlayCircleIcon2 className="h-4 w-4 mr-2" />
                        Watch
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="games" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyGames.map((game) => (
                <motion.div key={game.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-3 rounded-lg ${game.bgColor}`}>
                          <game.icon className={`h-6 w-6 ${game.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{game.title}</h3>
                          <p className="text-sm text-gray-600">{game.description}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between text-sm">
                          <span>Category:</span>
                          <span>{game.category}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Age Group:</span>
                          <span className={getAgeGroupColor(game.ageGroup)}>{game.ageGroup}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Difficulty:</span>
                          <Badge className={getDifficultyColor(game.difficulty)}>
                            {game.difficulty}
                          </Badge>
                        </div>
                      </div>
                      
                      <Button className="w-full">
                        <PlayCircleIcon2 className="h-4 w-4 mr-2" />
                        Play Game
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Learning Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-green-600 mb-2">
                          {Math.round((completedModules / educationModules.length) * 100)}%
                        </div>
                        <p className="text-sm text-gray-600">
                          {completedModules} of {educationModules.length} modules completed
                        </p>
                      </div>
                      
                      <Progress value={(completedModules / educationModules.length) * 100} className="h-3" />
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-semibold text-green-600">{completedModules}</div>
                          <div className="text-gray-600">Completed</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-gray-600">
                            {educationModules.length - completedModules}
                          </div>
                          <div className="text-gray-600">Remaining</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AwardIcon className="h-5 w-5 text-yellow-500" />
                      Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <div className="font-semibold text-sm">First Steps</div>
                          <div className="text-xs text-gray-600">Complete your first safety module</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          {completedModules > 0 ? 'Earned' : 'In Progress'}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <TargetIcon className="h-5 w-5 text-blue-600" />
                        <div>
                          <div className="font-semibold text-sm">Safety Scholar</div>
                          <div className="text-xs text-gray-600">Complete 50% of all modules</div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">
                          {completedModules >= educationModules.length * 0.5 ? 'Earned' : 'In Progress'}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <Crown className="h-5 w-5 text-purple-600" />
                        <div>
                          <div className="font-semibold text-sm">Safety Master</div>
                          <div className="text-xs text-gray-600">Complete all safety modules</div>
                        </div>
                        <Badge className="bg-purple-100 text-purple-800">
                          {completedModules === educationModules.length ? 'Earned' : 'In Progress'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ChildSafetyEducation;
