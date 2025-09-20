import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, User, Home, School, Activity, Heart, Clock, Users, 
  PlayCircle, BarChart3, AlertTriangle, CheckCircle, Star,
  Camera, Mic, Phone, MapPin, Wifi, Battery, Zap, Eye, Lock,
  Target, TrendingUp, Award, Calendar, BookOpen, Gamepad2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Alert, AlertDescription } from "@/components/ui/alert";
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

// Mock data for child safety progress
const safetyGoals = [
  {
    id: 1,
    title: "Daily Safety Check",
    description: "Complete morning safety routine",
    progress: 85,
    target: 100,
    category: "routine",
    icon: CheckCircle,
    color: "text-green-500",
    bgColor: "bg-green-50",
    streak: 12,
    reward: "Safety Star Badge"
  },
  {
    id: 2,
    title: "Emergency Preparedness",
    description: "Practice emergency procedures",
    progress: 60,
    target: 100,
    category: "emergency",
    icon: AlertTriangle,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    streak: 5,
    reward: "Emergency Expert Badge"
  },
  {
    id: 3,
    title: "Physical Activity",
    description: "Complete safe physical activities",
    progress: 90,
    target: 100,
    category: "fitness",
    icon: Activity,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    streak: 18,
    reward: "Active Kid Badge"
  },
  {
    id: 4,
    title: "Learning & Education",
    description: "Complete safety education modules",
    progress: 75,
    target: 100,
    category: "education",
    icon: BookOpen,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    streak: 8,
    reward: "Safety Scholar Badge"
  },
  {
    id: 5,
    title: "Screen Time Management",
    description: "Stay within healthy screen time limits",
    progress: 95,
    target: 100,
    category: "wellness",
    icon: Eye,
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    streak: 15,
    reward: "Digital Balance Badge"
  },
  {
    id: 6,
    title: "Social Safety",
    description: "Practice safe social interactions",
    progress: 70,
    target: 100,
    category: "social",
    icon: Users,
    color: "text-indigo-500",
    bgColor: "bg-indigo-50",
    streak: 6,
    reward: "Social Safety Badge"
  }
];

const recentAchievements = [
  {
    id: 1,
    title: "Safety Champion",
    description: "Completed 30 days of safety routines",
    icon: Award,
    color: "text-yellow-500",
    date: "2 days ago",
    points: 100
  },
  {
    id: 2,
    title: "Emergency Ready",
    description: "Mastered all emergency procedures",
    icon: Shield,
    color: "text-red-500",
    date: "1 week ago",
    points: 150
  },
  {
    id: 3,
    title: "Active Explorer",
    description: "Completed 100 safe activities",
    icon: Activity,
    color: "text-blue-500",
    date: "2 weeks ago",
    points: 200
  },
  {
    id: 4,
    title: "Safety Scholar",
    description: "Completed all safety education modules",
    icon: BookOpen,
    color: "text-purple-500",
    date: "3 weeks ago",
    points: 175
  }
];

const weeklyProgress = [
  { day: 'Mon', safety: 85, activity: 90, learning: 70, social: 80 },
  { day: 'Tue', safety: 92, activity: 85, learning: 85, social: 75 },
  { day: 'Wed', safety: 88, activity: 95, learning: 80, social: 90 },
  { day: 'Thu', safety: 90, activity: 88, learning: 75, social: 85 },
  { day: 'Fri', safety: 95, activity: 92, learning: 90, social: 95 },
  { day: 'Sat', safety: 80, activity: 85, learning: 60, social: 70 },
  { day: 'Sun', safety: 85, activity: 80, learning: 70, social: 80 }
];

const ChildSafetyProgress = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isLive, setIsLive] = useState(true);
  const [liveStats, setLiveStats] = useState({
    totalGoals: 6,
    completedGoals: 4,
    currentStreak: 15,
    totalPoints: 1250
  });

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        ...prev,
        completedGoals: Math.min(prev.totalGoals, prev.completedGoals + (Math.random() < 0.1 ? 1 : 0)),
        currentStreak: prev.currentStreak + (Math.random() < 0.05 ? 1 : 0),
        totalPoints: prev.totalPoints + (Math.random() < 0.2 ? Math.floor(Math.random() * 10) : 0)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'routine': return CheckCircle;
      case 'emergency': return AlertTriangle;
      case 'fitness': return Activity;
      case 'education': return BookOpen;
      case 'wellness': return Eye;
      case 'social': return Users;
      default: return Target;
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 90) return 'text-green-600';
    if (progress >= 70) return 'text-yellow-600';
    if (progress >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const getProgressBgColor = (progress: number) => {
    if (progress >= 90) return 'bg-green-100';
    if (progress >= 70) return 'bg-yellow-100';
    if (progress >= 50) return 'bg-orange-100';
    return 'bg-red-100';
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Progress
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Target className="h-8 w-8 text-red-500" />
                  Safety Progress & Goals
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Track your child's safety progress, achievements, and goals with real-time monitoring 
                  and personalized safety milestones.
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
                    {isLive ? 'Pause' : 'Resume'} Tracking
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Live Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Goals</CardTitle>
                <Target className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveStats.totalGoals}</div>
                <p className="text-xs text-muted-foreground">
                  Safety goals set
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
                <div className="text-2xl font-bold">{liveStats.completedGoals}</div>
                <p className="text-xs text-muted-foreground">
                  Goals achieved
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
                <TrendingUp className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveStats.currentStreak}</div>
                <p className="text-xs text-muted-foreground">
                  Days in a row
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Points</CardTitle>
                <Star className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveStats.totalPoints}</div>
                <p className="text-xs text-muted-foreground">
                  Safety points earned
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="goals">Safety Goals</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="analytics">Progress Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Safety Goals Overview */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-500" />
                      Safety Goals Overview
                    </CardTitle>
                    <CardDescription>
                      Current progress on all safety goals
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {safetyGoals.slice(0, 3).map((goal) => (
                        <div key={goal.id} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <goal.icon className={`h-4 w-4 ${goal.color}`} />
                              <span className="font-medium">{goal.title}</span>
                            </div>
                            <span className={`text-sm font-semibold ${getProgressColor(goal.progress)}`}>
                              {goal.progress}%
                            </span>
                          </div>
                          <Progress value={goal.progress} className="h-2" />
                          <div className="flex items-center justify-between text-xs text-gray-600">
                            <span>{goal.description}</span>
                            <span>{goal.streak} day streak</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Achievements */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-yellow-500" />
                      Recent Achievements
                    </CardTitle>
                    <CardDescription>
                      Latest safety achievements unlocked
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentAchievements.slice(0, 3).map((achievement) => (
                        <div key={achievement.id} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className={`p-2 rounded-lg ${achievement.color.replace('text-', 'bg-').replace('-500', '-50')}`}>
                            <achievement.icon className={`h-5 w-5 ${achievement.color}`} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">{achievement.title}</h4>
                            <p className="text-sm text-gray-600">{achievement.description}</p>
                            <p className="text-xs text-gray-500">{achievement.date}</p>
                          </div>
                          <Badge className="bg-yellow-100 text-yellow-800">
                            +{achievement.points} pts
                          </Badge>
                        </div>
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
                    Weekly Progress Overview
                  </CardTitle>
                  <CardDescription>
                    Safety progress over the past week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-7 gap-2">
                      {weeklyProgress.map((day, index) => (
                        <div key={index} className="text-center">
                          <div className="text-xs font-medium text-gray-600 mb-2">{day.day}</div>
                          <div className="space-y-1">
                            <div className="h-2 bg-green-100 rounded">
                              <div 
                                className="h-2 bg-green-500 rounded" 
                                style={{ width: `${day.safety}%` }}
                              ></div>
                            </div>
                            <div className="h-2 bg-blue-100 rounded">
                              <div 
                                className="h-2 bg-blue-500 rounded" 
                                style={{ width: `${day.activity}%` }}
                              ></div>
                            </div>
                            <div className="h-2 bg-purple-100 rounded">
                              <div 
                                className="h-2 bg-purple-500 rounded" 
                                style={{ width: `${day.learning}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-500 rounded"></div>
                        <span>Safety</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-blue-500 rounded"></div>
                        <span>Activity</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-purple-500 rounded"></div>
                        <span>Learning</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="goals" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyGoals.map((goal) => (
                <motion.div key={goal.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${goal.bgColor}`}>
                          <goal.icon className={`h-6 w-6 ${goal.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{goal.title}</CardTitle>
                          <CardDescription>{goal.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">Progress</span>
                            <span className={`text-sm font-semibold ${getProgressColor(goal.progress)}`}>
                              {goal.progress}%
                            </span>
                          </div>
                          <Progress value={goal.progress} className="h-2" />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Target:</span>
                            <span className="font-semibold ml-1">{goal.target}%</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Streak:</span>
                            <span className="font-semibold ml-1">{goal.streak} days</span>
                          </div>
                        </div>

                        <div className="p-3 bg-yellow-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span className="text-sm font-medium">Reward:</span>
                            <span className="text-sm">{goal.reward}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <Target className="h-4 w-4 mr-2" />
                        Update Progress
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {recentAchievements.map((achievement) => (
                <motion.div key={achievement.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${achievement.color.replace('text-', 'bg-').replace('-500', '-50')}`}>
                          <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <CardDescription>{achievement.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Earned:</span>
                          <span className="text-sm font-semibold">{achievement.date}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Points:</span>
                          <Badge className="bg-yellow-100 text-yellow-800">
                            +{achievement.points} pts
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <Award className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Progress Trends */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Progress Trends
                    </CardTitle>
                    <CardDescription>
                      Safety progress over time
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">+15%</div>
                        <p className="text-sm text-gray-600">This month</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Safety Goals</span>
                          <span className="font-semibold">+12%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Physical Activity</span>
                          <span className="font-semibold">+8%</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Learning</span>
                          <span className="font-semibold">+20%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Safety Score */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-500" />
                      Overall Safety Score
                    </CardTitle>
                    <CardDescription>
                      Comprehensive safety assessment
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-red-600">92</div>
                        <p className="text-sm text-gray-600">Out of 100</p>
                        <Progress value={92} className="h-3 mt-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Routine Safety</span>
                          <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Emergency Preparedness</span>
                          <Badge className="bg-yellow-100 text-yellow-800">Good</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Physical Safety</span>
                          <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                        </div>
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

export default ChildSafetyProgress;
