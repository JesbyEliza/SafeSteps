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
  Video as VideoIcon, Play, Pause, Square, RotateCcw, Maximize,
  Send, Smile, Frown, ThumbsUp, ThumbsDown, Download, Share2,
  RefreshCw, Filter, Search, Calendar as CalendarIcon,
  Monitor, Smartphone as SmartphoneIcon, Tablet, Laptop, Tv,
  PauseCircle, PlayCircle as PlayCircleIcon, StopCircle, RotateCcw as RotateCcwIcon,
  GraduationCap, PenTool, Calculator, Globe, Microscope, Palette, Music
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

// Mock data for child safety study time
const studyData = {
  totalToday: 2.5,
  dailyGoal: 3.0,
  weeklyTotal: 15.5,
  weeklyGoal: 18.0,
  subjects: [
    {
      id: 1,
      name: "Mathematics",
      icon: Calculator,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      timeToday: 45,
      timeGoal: 60,
      progress: 85,
      isActive: true,
      lastStudied: "10 minutes ago"
    },
    {
      id: 2,
      name: "Science",
      icon: Microscope,
      color: "text-green-500",
      bgColor: "bg-green-50",
      timeToday: 30,
      timeGoal: 45,
      progress: 70,
      isActive: false,
      lastStudied: "1 hour ago"
    },
    {
      id: 3,
      name: "Language Arts",
      icon: BookOpen,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      timeToday: 40,
      timeGoal: 45,
      progress: 90,
      isActive: false,
      lastStudied: "2 hours ago"
    },
    {
      id: 4,
      name: "History",
      icon: Globe,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      timeToday: 25,
      timeGoal: 30,
      progress: 80,
      isActive: false,
      lastStudied: "3 hours ago"
    },
    {
      id: 5,
      name: "Art",
      icon: Palette,
      color: "text-pink-500",
      bgColor: "bg-pink-50",
      timeToday: 20,
      timeGoal: 30,
      progress: 65,
      isActive: false,
      lastStudied: "Yesterday"
    },
    {
      id: 6,
      name: "Music",
      icon: Music,
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
      timeToday: 15,
      timeGoal: 20,
      progress: 75,
      isActive: false,
      lastStudied: "Yesterday"
    }
  ],
  studySessions: [
    {
      id: 1,
      subject: "Mathematics",
      duration: 45,
      startTime: "2:00 PM",
      endTime: "2:45 PM",
      focus: "Algebra",
      productivity: 85,
      breaks: 1,
      icon: Calculator,
      color: "text-blue-500"
    },
    {
      id: 2,
      subject: "Science",
      duration: 30,
      startTime: "1:00 PM",
      endTime: "1:30 PM",
      focus: "Biology",
      productivity: 90,
      breaks: 0,
      icon: Microscope,
      color: "text-green-500"
    },
    {
      id: 3,
      subject: "Language Arts",
      duration: 40,
      startTime: "10:00 AM",
      endTime: "10:40 AM",
      focus: "Reading Comprehension",
      productivity: 75,
      breaks: 1,
      icon: BookOpen,
      color: "text-purple-500"
    }
  ],
  achievements: [
    {
      id: 1,
      title: "Study Streak",
      description: "Studied for 7 consecutive days",
      icon: Flame,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      earned: true,
      date: "Today"
    },
    {
      id: 2,
      title: "Math Master",
      description: "Completed 10 math problems correctly",
      icon: Calculator,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      earned: true,
      date: "Yesterday"
    },
    {
      id: 3,
      title: "Focused Learner",
      description: "Studied for 2 hours without breaks",
      icon: Target,
      color: "text-green-500",
      bgColor: "bg-green-50",
      earned: false,
      date: "In Progress"
    }
  ]
};

const studyTips = [
  {
    id: 1,
    title: "Take Regular Breaks",
    description: "Study for 25 minutes, then take a 5-minute break to stay focused",
    icon: Clock,
    color: "text-blue-500"
  },
  {
    id: 2,
    title: "Create a Study Schedule",
    description: "Plan your study time in advance to build good habits",
    icon: Calendar,
    color: "text-green-500"
  },
  {
    id: 3,
    title: "Find a Quiet Space",
    description: "Choose a distraction-free environment for better concentration",
    icon: Home,
    color: "text-purple-500"
  },
  {
    id: 4,
    title: "Ask for Help",
    description: "Don't hesitate to ask parents or teachers when you need assistance",
    icon: Users,
    color: "text-orange-500"
  }
];

const ChildSafetyStudyTime = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isStudying, setIsStudying] = useState(false);
  const [currentSubject, setCurrentSubject] = useState(1);
  const [studyTimer, setStudyTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isStudying) {
      interval = setInterval(() => {
        setStudyTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isStudying]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 90) return 'text-green-600';
    if (progress >= 75) return 'text-blue-600';
    if (progress >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProductivityColor = (productivity: number) => {
    if (productivity >= 85) return 'text-green-600';
    if (productivity >= 70) return 'text-blue-600';
    if (productivity >= 55) return 'text-yellow-600';
    return 'text-red-600';
  };

  const startStudySession = () => {
    setIsStudying(true);
    setStudyTimer(0);
  };

  const stopStudySession = () => {
    setIsStudying(false);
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Study Time
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <GraduationCap className="h-8 w-8 text-red-500" />
                  Study Time Management
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Track and manage your child's study time with safety-focused monitoring, 
                  educational progress tracking, and healthy learning habits.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Study Status</span>
                      <div className={`w-3 h-3 rounded-full ${isStudying ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                    </div>
                    <Badge className={isStudying ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {isStudying ? 'STUDYING' : 'BREAK'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={isStudying ? stopStudySession : startStudySession}
                    variant={isStudying ? 'destructive' : 'default'}
                  >
                    {isStudying ? 'Stop Studying' : 'Start Studying'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Study Timer */}
        {isStudying && (
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="text-center bg-green-50 border-green-200">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-4xl font-bold text-green-600">
                    {formatTime(studyTimer)}
                  </div>
                  <div className="text-lg text-green-700">
                    Currently studying: {studyData.subjects.find(s => s.id === currentSubject)?.name}
                  </div>
                  <div className="flex justify-center gap-4">
                    <Button onClick={stopStudySession} variant="destructive">
                      <StopCircle className="h-4 w-4 mr-2" />
                      End Session
                    </Button>
                    <Button onClick={() => setStudyTimer(0)} variant="outline">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reset Timer
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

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
                <CardTitle className="text-sm font-medium">Today's Study</CardTitle>
                <Clock className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{studyData.totalToday}h</div>
                <p className="text-xs text-muted-foreground">
                  of {studyData.dailyGoal}h goal
                </p>
                <Progress value={(studyData.totalToday / studyData.dailyGoal) * 100} className="h-2 mt-2" />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Weekly Total</CardTitle>
                <BarChart3 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{studyData.weeklyTotal}h</div>
                <p className="text-xs text-muted-foreground">
                  of {studyData.weeklyGoal}h goal
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Subjects</CardTitle>
                <BookOpen className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {studyData.subjects.filter(s => s.isActive).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  currently studying
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Learning Score</CardTitle>
                <Award className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">88%</div>
                <p className="text-xs text-muted-foreground">
                  overall progress
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="subjects">Subjects</TabsTrigger>
            <TabsTrigger value="sessions">Sessions</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Study Tips */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      Study Tips
                    </CardTitle>
                    <CardDescription>
                      Helpful tips for effective studying
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {studyTips.map((tip) => (
                        <div key={tip.id} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                          <tip.icon className={`h-4 w-4 ${tip.color} mt-0.5 flex-shrink-0`} />
                          <div>
                            <h4 className="font-semibold text-sm">{tip.title}</h4>
                            <p className="text-xs text-gray-600">{tip.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Sessions */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-green-500" />
                      Recent Study Sessions
                    </CardTitle>
                    <CardDescription>
                      Latest study activities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {studyData.studySessions.map((session) => (
                        <div key={session.id} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className={`p-2 rounded-lg ${session.color.replace('text-', 'bg-').replace('-500', '-50')}`}>
                            <session.icon className={`h-4 w-4 ${session.color}`} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{session.subject}</h4>
                            <p className="text-xs text-gray-600">{session.focus}</p>
                            <p className="text-xs text-gray-500">{session.startTime} - {session.endTime}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold">{session.duration}m</div>
                            <div className={`text-xs ${getProductivityColor(session.productivity)}`}>
                              {session.productivity}% focus
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {studyData.subjects.map((subject) => (
                <motion.div key={subject.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${subject.bgColor}`}>
                          <subject.icon className={`h-6 w-6 ${subject.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{subject.name}</CardTitle>
                          <CardDescription>
                            {subject.isActive ? 'Currently Active' : 'Inactive'}
                          </CardDescription>
                        </div>
                        <Badge className={subject.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                          {subject.isActive ? 'ACTIVE' : 'INACTIVE'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Time Today:</span>
                          <span className={`text-sm font-semibold ${getProgressColor(subject.progress)}`}>
                            {subject.timeToday}m / {subject.timeGoal}m
                          </span>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progress</span>
                            <span className="font-semibold">{subject.progress}%</span>
                          </div>
                          <Progress value={subject.progress} className="h-2" />
                        </div>
                        
                        <div className="text-sm text-gray-500">
                          Last studied: {subject.lastStudied}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full" 
                        variant={subject.isActive ? "destructive" : "default"}
                        onClick={() => setCurrentSubject(subject.id)}
                      >
                        {subject.isActive ? 'Stop Studying' : 'Start Studying'}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="sessions" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {studyData.studySessions.map((session) => (
                <motion.div key={session.id} variants={itemVariants}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${session.color.replace('text-', 'bg-').replace('-500', '-50')}`}>
                          <session.icon className={`h-6 w-6 ${session.color}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">{session.subject}</h3>
                            <Badge className="bg-blue-100 text-blue-800">
                              {session.duration} minutes
                            </Badge>
                            <span className="text-sm text-gray-500">{session.startTime} - {session.endTime}</span>
                          </div>
                          <p className="text-gray-700 mb-2">Focus: {session.focus}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className={`${getProductivityColor(session.productivity)}`}>
                              Productivity: {session.productivity}%
                            </span>
                            <span className="text-gray-500">
                              Breaks: {session.breaks}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {studyData.achievements.map((achievement) => (
                <motion.div key={achievement.id} variants={itemVariants}>
                  <Card className={`hover:shadow-lg transition-shadow ${achievement.earned ? 'border-green-200 bg-green-50' : 'border-gray-200'}`}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${achievement.bgColor}`}>
                          <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <CardDescription>{achievement.description}</CardDescription>
                        </div>
                        {achievement.earned && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Status:</span>
                          <Badge className={achievement.earned ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                            {achievement.earned ? 'Earned' : 'In Progress'}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-gray-500">
                          {achievement.earned ? `Earned: ${achievement.date}` : `Progress: ${achievement.date}`}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ChildSafetyStudyTime;
