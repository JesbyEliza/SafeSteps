import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, User, Home, School, Activity, Heart, Clock, Users, 
  PlayCircle, BarChart3, AlertTriangle, CheckCircle, Star,
  Camera, Mic, Phone, MapPin, Wifi, Battery, Zap, Eye, Lock,
  Target, TrendingUp, Award, Calendar, BookOpen, Gamepad2,
  Trophy, Medal, Crown, Gem, Sparkles, Flame, Zap as ZapIcon,
  Plus, Edit, Trash2, Bell, BellOff, Timer, Sunrise, Sunset,
  Dumbbell, Bike, Waves, Mountain, StretchHorizontal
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

// Mock data for child safety fitness
const fitnessActivities = [
  {
    id: 1,
    name: "Safe Stretching",
    description: "Gentle stretching exercises for flexibility and safety",
    duration: 15,
    calories: 25,
    difficulty: "Easy",
    category: "flexibility",
    icon: StretchHorizontal,
    color: "text-green-500",
    bgColor: "bg-green-50",
    safetyTips: ["Warm up first", "Stop if you feel pain", "Use proper form"],
    completed: true,
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Balance Games",
    description: "Fun balance activities to improve coordination",
    duration: 20,
    calories: 40,
    difficulty: "Easy",
    category: "balance",
    icon: Activity,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    safetyTips: ["Use soft surface", "Have adult nearby", "Start slow"],
    completed: true,
    date: "2024-01-14"
  },
  {
    id: 3,
    name: "Safe Running",
    description: "Supervised running with safety guidelines",
    duration: 30,
    calories: 120,
    difficulty: "Medium",
    category: "cardio",
    icon: Zap,
    color: "text-red-500",
    bgColor: "bg-red-50",
    safetyTips: ["Wear proper shoes", "Stay hydrated", "Run in safe areas"],
    completed: false,
    date: "2024-01-16"
  },
  {
    id: 4,
    name: "Strength Building",
    description: "Safe strength exercises using body weight",
    duration: 25,
    calories: 80,
    difficulty: "Medium",
    category: "strength",
    icon: Dumbbell,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    safetyTips: ["Focus on form", "Don't overexert", "Use body weight only"],
    completed: false,
    date: "2024-01-16"
  },
  {
    id: 5,
    name: "Swimming Safety",
    description: "Water safety and swimming exercises",
    duration: 45,
    calories: 200,
    difficulty: "Medium",
    category: "swimming",
    icon: Waves,
    color: "text-cyan-500",
    bgColor: "bg-cyan-50",
    safetyTips: ["Always have adult supervision", "Wear life jacket", "Know your limits"],
    completed: false,
    date: "2024-01-17"
  },
  {
    id: 6,
    name: "Bike Safety",
    description: "Safe cycling with proper safety gear",
    duration: 40,
    calories: 150,
    difficulty: "Medium",
    category: "cycling",
    icon: Bike,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    safetyTips: ["Wear helmet", "Check bike condition", "Follow traffic rules"],
    completed: false,
    date: "2024-01-17"
  }
];

const fitnessStats = {
  totalActivities: 6,
  completedActivities: 2,
  totalCalories: 65,
  weeklyGoal: 500,
  currentStreak: 5,
  safetyScore: 95
};

const weeklyProgress = [
  { day: 'Mon', activities: 2, calories: 65, safety: 95 },
  { day: 'Tue', activities: 3, calories: 120, safety: 92 },
  { day: 'Wed', activities: 1, calories: 40, safety: 98 },
  { day: 'Thu', activities: 4, calories: 180, safety: 90 },
  { day: 'Fri', activities: 2, calories: 80, safety: 94 },
  { day: 'Sat', activities: 3, calories: 150, safety: 96 },
  { day: 'Sun', activities: 1, calories: 30, safety: 97 }
];

const safetyAlerts = [
  {
    id: 1,
    type: "info",
    message: "Remember to warm up before any physical activity",
    time: "5 min ago",
    icon: AlertTriangle,
    color: "text-blue-600"
  },
  {
    id: 2,
    type: "success",
    message: "Great job! You've maintained proper form during exercises",
    time: "10 min ago",
    icon: CheckCircle,
    color: "text-green-600"
  },
  {
    id: 3,
    type: "warning",
    message: "Take a break if you feel tired or uncomfortable",
    time: "15 min ago",
    icon: AlertTriangle,
    color: "text-yellow-600"
  }
];

const ChildSafetyFitness = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isLive, setIsLive] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [newActivity, setNewActivity] = useState({
    name: '',
    description: '',
    duration: 30,
    difficulty: 'Easy',
    category: 'flexibility',
    safetyTips: []
  });

  const [activities, setActivities] = useState(fitnessActivities);
  const [stats, setStats] = useState(fitnessStats);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        safetyScore: Math.max(80, Math.min(100, prev.safetyScore + (Math.random() - 0.5) * 2))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'flexibility': return StretchHorizontal;
      case 'balance': return Activity;
      case 'cardio': return Zap;
      case 'strength': return Dumbbell;
      case 'swimming': return Waves;
      case 'cycling': return Bike;
      case 'hiking': return Mountain;
      default: return Activity;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const toggleActivityCompletion = (id: number) => {
    setActivities(prev => prev.map(activity => 
      activity.id === id ? { ...activity, completed: !activity.completed } : activity
    ));
    
    // Update stats
    setStats(prev => ({
      ...prev,
      completedActivities: prev.completedActivities + (activities.find(a => a.id === id)?.completed ? -1 : 1),
      totalCalories: prev.totalCalories + (activities.find(a => a.id === id)?.completed ? -activities.find(a => a.id === id)?.calories : activities.find(a => a.id === id)?.calories) || 0
    }));
  };

  const filteredActivities = activities.filter(activity => {
    if (selectedCategory === "all") return true;
    return activity.category === selectedCategory;
  });

  const completedActivities = activities.filter(a => a.completed);
  const pendingActivities = activities.filter(a => !a.completed);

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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Fitness
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Dumbbell className="h-8 w-8 text-red-500" />
                  Safety Fitness
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Safe and supervised physical activities designed specifically for children, 
                  with real-time safety monitoring and proper form guidance.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Live Status</span>
                      <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                    </div>
                    <Badge className={isLive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {isLive ? 'ACTIVE' : 'PAUSED'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={() => setIsLive(!isLive)}
                    variant={isLive ? 'destructive' : 'default'}
                  >
                    {isLive ? 'Pause' : 'Resume'} Monitoring
                  </Button>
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
                <CardTitle className="text-sm font-medium">Total Activities</CardTitle>
                <Activity className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalActivities}</div>
                <p className="text-xs text-muted-foreground">
                  Available activities
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completed</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.completedActivities}</div>
                <p className="text-xs text-muted-foreground">
                  Activities completed
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Calories Burned</CardTitle>
                <Zap className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalCalories}</div>
                <div className="flex items-center gap-2 mt-1">
                  <Progress value={(stats.totalCalories / stats.weeklyGoal) * 100} className="w-16 h-2" />
                  <span className="text-xs text-gray-600">{stats.weeklyGoal} goal</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Safety Score</CardTitle>
                <Shield className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.safetyScore}</div>
                <div className="flex items-center gap-2 mt-1">
                  <Progress value={stats.safetyScore} className="w-16 h-2" />
                  <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="safety">Safety</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Recent Activities */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-500" />
                      Recent Activities
                    </CardTitle>
                    <CardDescription>
                      Latest completed safety fitness activities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {completedActivities.slice(0, 3).map((activity) => (
                        <div key={activity.id} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                            <activity.icon className={`h-5 w-5 ${activity.color}`} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">{activity.name}</h4>
                            <p className="text-sm text-gray-600">{activity.description}</p>
                            <p className="text-xs text-gray-500">{activity.date}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold">{activity.calories} cal</div>
                            <div className="text-xs text-gray-600">{activity.duration} min</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Safety Alerts */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      Safety Alerts
                    </CardTitle>
                    <CardDescription>
                      Important safety reminders and tips
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {safetyAlerts.map((alert) => (
                        <Alert key={alert.id}>
                          <alert.icon className={`h-4 w-4 ${alert.color}`} />
                          <AlertDescription>
                            <div className="flex items-center justify-between">
                              <span>{alert.message}</span>
                              <span className="text-xs text-gray-500">{alert.time}</span>
                            </div>
                          </AlertDescription>
                        </Alert>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Weekly Progress Chart */}
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-purple-500" />
                    Weekly Progress
                  </CardTitle>
                  <CardDescription>
                    Fitness activities and safety scores over the past week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-7 gap-2">
                      {weeklyProgress.map((day, index) => (
                        <div key={index} className="text-center">
                          <div className="text-xs font-medium text-gray-600 mb-2">{day.day}</div>
                          <div className="space-y-1">
                            <div className="h-2 bg-blue-100 rounded">
                              <div 
                                className="h-2 bg-blue-500 rounded" 
                                style={{ width: `${(day.activities / 4) * 100}%` }}
                              ></div>
                            </div>
                            <div className="h-2 bg-green-100 rounded">
                              <div 
                                className="h-2 bg-green-500 rounded" 
                                style={{ width: `${day.safety}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {day.activities} act
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-blue-500 rounded"></div>
                        <span>Activities</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-500 rounded"></div>
                        <span>Safety Score</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="activities" className="space-y-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
              >
                All
              </Button>
              <Button
                variant={selectedCategory === "flexibility" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("flexibility")}
              >
                Flexibility
              </Button>
              <Button
                variant={selectedCategory === "balance" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("balance")}
              >
                Balance
              </Button>
              <Button
                variant={selectedCategory === "cardio" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("cardio")}
              >
                Cardio
              </Button>
              <Button
                variant={selectedCategory === "strength" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("strength")}
              >
                Strength
              </Button>
              <Button
                variant={selectedCategory === "swimming" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("swimming")}
              >
                Waves
              </Button>
              <Button
                variant={selectedCategory === "cycling" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("cycling")}
              >
                Cycling
              </Button>
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {filteredActivities.map((activity) => (
                <motion.div key={activity.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${activity.bgColor}`}>
                          <activity.icon className={`h-6 w-6 ${activity.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{activity.name}</CardTitle>
                          <CardDescription>{activity.description}</CardDescription>
                        </div>
                        <Badge className={getDifficultyColor(activity.difficulty)}>
                          {activity.difficulty}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Duration:</span>
                            <span className="font-semibold ml-1">{activity.duration} min</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Calories:</span>
                            <span className="font-semibold ml-1">{activity.calories}</span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm">Safety Tips:</h4>
                          <ul className="text-xs space-y-1">
                            {activity.safetyTips.map((tip, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <Shield className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full" 
                        variant={activity.completed ? "outline" : "default"}
                        onClick={() => toggleActivityCompletion(activity.id)}
                      >
                        {activity.completed ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Completed
                          </>
                        ) : (
                          <>
                            <PlayCircle className="h-4 w-4 mr-2" />
                            Start Activity
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Progress Summary */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Progress Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">
                          {Math.round((stats.completedActivities / stats.totalActivities) * 100)}%
                        </div>
                        <p className="text-sm text-gray-600">Activity Completion Rate</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Activities Completed</span>
                          <span className="font-semibold">{stats.completedActivities}/{stats.totalActivities}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Calories Burned</span>
                          <span className="font-semibold">{stats.totalCalories}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Current Streak</span>
                          <span className="font-semibold">{stats.currentStreak} days</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Safety Metrics */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-500" />
                      Safety Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-red-600">{stats.safetyScore}</div>
                        <p className="text-sm text-gray-600">Safety Score</p>
                        <Progress value={stats.safetyScore} className="h-2 mt-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Form Accuracy</span>
                          <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Safety Compliance</span>
                          <Badge className="bg-green-100 text-green-800">Perfect</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Injury Prevention</span>
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="safety" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Safety Guidelines */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-blue-500" />
                      Safety Guidelines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-1">Always Warm Up</h4>
                        <p className="text-sm text-green-700">Start with 5-10 minutes of light activity</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-1">Use Proper Form</h4>
                        <p className="text-sm text-blue-700">Focus on technique over speed or intensity</p>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <h4 className="font-semibold text-yellow-800 mb-1">Stay Hydrated</h4>
                        <p className="text-sm text-yellow-700">Drink water before, during, and after exercise</p>
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg">
                        <h4 className="font-semibold text-red-800 mb-1">Stop if Uncomfortable</h4>
                        <p className="text-sm text-red-700">Listen to your body and rest when needed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Emergency Procedures */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      Emergency Procedures
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 border rounded-lg">
                        <h4 className="font-semibold text-red-600 mb-1">Minor Injury</h4>
                        <p className="text-sm text-gray-600">Stop activity, apply ice, rest, and inform adult</p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <h4 className="font-semibold text-red-600 mb-1">Serious Injury</h4>
                        <p className="text-sm text-gray-600">Call emergency services immediately</p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <h4 className="font-semibold text-red-600 mb-1">Overheating</h4>
                        <p className="text-sm text-gray-600">Move to shade, drink water, cool down</p>
                      </div>
                      <div className="p-3 border rounded-lg">
                        <h4 className="font-semibold text-red-600 mb-1">Difficulty Breathing</h4>
                        <p className="text-sm text-gray-600">Stop immediately, sit down, call for help</p>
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

export default ChildSafetyFitness;
