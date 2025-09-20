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
  GraduationCap, PenTool, Calculator, Globe, Microscope, Palette, Music,
  TreePine, Sun, Cloud, Wind, Droplets, Thermometer, Compass, Map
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

// Mock data for child safety outdoor activities
const outdoorData = {
  totalToday: 1.5,
  dailyGoal: 2.0,
  weeklyTotal: 10.5,
  weeklyGoal: 14.0,
  activities: [
    {
      id: 1,
      name: "Playground Play",
      icon: PlayCircle,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      timeToday: 45,
      timeGoal: 60,
      safety: "high",
      location: "Local Playground",
      isActive: true,
      lastActivity: "15 minutes ago"
    },
    {
      id: 2,
      name: "Nature Walk",
      icon: TreePine,
      color: "text-green-500",
      bgColor: "bg-green-50",
      timeToday: 30,
      timeGoal: 45,
      safety: "high",
      location: "Park Trail",
      isActive: false,
      lastActivity: "1 hour ago"
    },
    {
      id: 3,
      name: "Bike Riding",
      icon: Bike,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      timeToday: 20,
      timeGoal: 30,
      safety: "medium",
      location: "Neighborhood",
      isActive: false,
      lastActivity: "2 hours ago"
    },
    {
      id: 4,
      name: "Swimming",
      icon: Waves,
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
      timeToday: 0,
      timeGoal: 30,
      safety: "high",
      location: "Community Pool",
      isActive: false,
      lastActivity: "Yesterday"
    },
    {
      id: 5,
      name: "Sports",
      icon: Trophy,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      timeToday: 0,
      timeGoal: 45,
      safety: "medium",
      location: "Sports Field",
      isActive: false,
      lastActivity: "Last Week"
    },
    {
      id: 6,
      name: "Gardening",
      icon: TreePine,
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
      timeToday: 0,
      timeGoal: 20,
      safety: "high",
      location: "Backyard",
      isActive: false,
      lastActivity: "Last Week"
    }
  ],
  weather: {
    temperature: 72,
    condition: "Sunny",
    humidity: 45,
    windSpeed: 8,
    uvIndex: 6,
    airQuality: "Good"
  },
  safetyAlerts: [
    {
      id: 1,
      type: "info",
      title: "UV Index Moderate",
      description: "Remember to apply sunscreen before outdoor activities",
      time: "30 minutes ago",
      icon: Sun,
      color: "text-yellow-600"
    },
    {
      id: 2,
      type: "success",
      title: "Safety Equipment Checked",
      description: "Helmet and safety gear verified before bike riding",
      time: "1 hour ago",
      icon: CheckCircle,
      color: "text-green-600"
    },
    {
      id: 3,
      type: "warning",
      title: "Weather Change Expected",
      description: "Light rain expected in 2 hours - plan indoor backup activities",
      time: "2 hours ago",
      icon: Cloud,
      color: "text-blue-600"
    }
  ],
  achievements: [
    {
      id: 1,
      title: "Outdoor Explorer",
      description: "Spent 2 hours outdoors today",
      icon: Mountain,
      color: "text-green-500",
      bgColor: "bg-green-50",
      earned: true,
      date: "Today"
    },
    {
      id: 2,
      title: "Safety First",
      description: "Completed 5 outdoor activities safely",
      icon: Shield,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      earned: true,
      date: "Yesterday"
    },
    {
      id: 3,
      title: "Nature Lover",
      description: "Visited 3 different outdoor locations this week",
      icon: TreePine,
      color: "text-emerald-500",
      bgColor: "bg-emerald-50",
      earned: false,
      date: "In Progress"
    }
  ]
};

const safetyTips = [
  {
    id: 1,
    title: "Wear Sunscreen",
    description: "Apply SPF 30+ sunscreen every 2 hours when outdoors",
    icon: Sun,
    color: "text-yellow-500"
  },
  {
    id: 2,
    title: "Stay Hydrated",
    description: "Drink water regularly, especially in hot weather",
    icon: Droplets,
    color: "text-blue-500"
  },
  {
    id: 3,
    title: "Wear Safety Gear",
    description: "Always wear helmets and protective equipment for sports",
    icon: Shield,
    color: "text-red-500"
  },
  {
    id: 4,
    title: "Check Weather",
    description: "Monitor weather conditions before outdoor activities",
    icon: Cloud,
    color: "text-gray-500"
  }
];

const ChildSafetyOutdoorActivities = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isOutdoor, setIsOutdoor] = useState(true);
  const [currentActivity, setCurrentActivity] = useState(1);

  const getSafetyColor = (safety: string) => {
    switch (safety) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getSafetyBgColor = (safety: string) => {
    switch (safety) {
      case 'high': return 'bg-green-100';
      case 'medium': return 'bg-yellow-100';
      case 'low': return 'bg-red-100';
      default: return 'bg-gray-100';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'success': return 'bg-green-100 text-green-800 border-green-200';
      case 'info': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getUVColor = (uvIndex: number) => {
    if (uvIndex <= 2) return 'text-green-600';
    if (uvIndex <= 5) return 'text-yellow-600';
    if (uvIndex <= 7) return 'text-orange-600';
    if (uvIndex <= 10) return 'text-red-600';
    return 'text-purple-600';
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Outdoor Activities
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <TreePine className="h-8 w-8 text-red-500" />
                  Outdoor Activities
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Track and manage your child's outdoor activities with safety monitoring, 
                  weather awareness, and healthy outdoor habits.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Outdoor Status</span>
                      <div className={`w-3 h-3 rounded-full ${isOutdoor ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                    </div>
                    <Badge className={isOutdoor ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {isOutdoor ? 'OUTDOORS' : 'INDOORS'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={() => setIsOutdoor(!isOutdoor)}
                    variant={isOutdoor ? 'destructive' : 'default'}
                  >
                    {isOutdoor ? 'Go Indoors' : 'Go Outdoors'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Weather Card */}
        <motion.div 
          className="mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sun className="h-5 w-5 text-yellow-500" />
                Current Weather & Safety
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{outdoorData.weather.temperature}°F</div>
                  <p className="text-sm text-gray-600">Temperature</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-600">{outdoorData.weather.condition}</div>
                  <p className="text-sm text-gray-600">Condition</p>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold ${getUVColor(outdoorData.weather.uvIndex)}`}>
                    {outdoorData.weather.uvIndex}
                  </div>
                  <p className="text-sm text-gray-600">UV Index</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{outdoorData.weather.airQuality}</div>
                  <p className="text-sm text-gray-600">Air Quality</p>
                </div>
              </div>
            </CardContent>
          </Card>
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
                <CardTitle className="text-sm font-medium">Today's Outdoor Time</CardTitle>
                <Sun className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{outdoorData.totalToday}h</div>
                <p className="text-xs text-muted-foreground">
                  of {outdoorData.dailyGoal}h goal
                </p>
                <Progress value={(outdoorData.totalToday / outdoorData.dailyGoal) * 100} className="h-2 mt-2" />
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
                <div className="text-2xl font-bold">{outdoorData.weeklyTotal}h</div>
                <p className="text-xs text-muted-foreground">
                  of {outdoorData.weeklyGoal}h goal
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Activities</CardTitle>
                <Activity className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {outdoorData.activities.filter(a => a.isActive).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  currently active
                </p>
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
                <div className="text-2xl font-bold">92%</div>
                <p className="text-xs text-muted-foreground">
                  outdoor safety
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="safety">Safety</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Safety Tips */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-500" />
                      Outdoor Safety Tips
                    </CardTitle>
                    <CardDescription>
                      Important safety reminders for outdoor activities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {safetyTips.map((tip) => (
                        <div key={tip.id} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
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

              {/* Safety Alerts */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                      Safety Alerts
                    </CardTitle>
                    <CardDescription>
                      Recent outdoor safety notifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {outdoorData.safetyAlerts.map((alert) => (
                        <Alert key={alert.id} className={getAlertColor(alert.type)}>
                          <alert.icon className={`h-4 w-4 ${alert.color}`} />
                          <AlertDescription>
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-semibold">{alert.title}</h4>
                                <p className="text-sm">{alert.description}</p>
                                <p className="text-xs text-gray-500">{alert.time}</p>
                              </div>
                            </div>
                          </AlertDescription>
                        </Alert>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="activities" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {outdoorData.activities.map((activity) => (
                <motion.div key={activity.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${activity.bgColor}`}>
                          <activity.icon className={`h-6 w-6 ${activity.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{activity.name}</CardTitle>
                          <CardDescription>{activity.location}</CardDescription>
                        </div>
                        <Badge className={activity.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                          {activity.isActive ? 'ACTIVE' : 'INACTIVE'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Time Today:</span>
                          <span className="text-sm font-semibold">
                            {activity.timeToday}m / {activity.timeGoal}m
                          </span>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progress</span>
                            <span className="font-semibold">
                              {Math.round((activity.timeToday / activity.timeGoal) * 100)}%
                            </span>
                          </div>
                          <Progress value={(activity.timeToday / activity.timeGoal) * 100} className="h-2" />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Safety:</span>
                          <Badge className={`${getSafetyBgColor(activity.safety)} ${getSafetyColor(activity.safety)} border-0`}>
                            {activity.safety}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-gray-500">
                          Last activity: {activity.lastActivity}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full" 
                        variant={activity.isActive ? "destructive" : "default"}
                        onClick={() => setCurrentActivity(activity.id)}
                      >
                        {activity.isActive ? 'End Activity' : 'Start Activity'}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="safety" className="space-y-6">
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
                      <Settings className="h-5 w-5 text-blue-500" />
                      Safety Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Location Tracking</span>
                      <Button variant="outline" size="sm">
                        <MapPin className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Weather Alerts</span>
                      <Button variant="outline" size="sm">
                        <Cloud className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">UV Monitoring</span>
                      <Button variant="outline" size="sm">
                        <Sun className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Contacts</span>
                      <Button variant="outline" size="sm">
                        <Phone className="h-4 w-4 mr-2" />
                        Configured
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-500" />
                      Safety Checklist
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sunscreen Applied</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Done
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Safety Gear On</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Done
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Water Bottle Ready</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Done
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Plan</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {outdoorData.achievements.map((achievement) => (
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

export default ChildSafetyOutdoorActivities;
