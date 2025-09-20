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
  PauseCircle, PlayCircle as PlayCircleIcon, StopCircle, RotateCcw as RotateCcwIcon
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

// Mock data for child safety screen time
const screenTimeData = {
  totalToday: 2.5,
  dailyLimit: 3.0,
  weeklyAverage: 2.8,
  devices: [
    {
      id: 1,
      name: "Tablet",
      icon: Tablet,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      timeToday: 1.2,
      timeLimit: 1.5,
      isActive: true,
      lastUsed: "5 minutes ago"
    },
    {
      id: 2,
      name: "Smartphone",
      icon: SmartphoneIcon,
      color: "text-green-500",
      bgColor: "bg-green-50",
      timeToday: 0.8,
      timeLimit: 1.0,
      isActive: false,
      lastUsed: "1 hour ago"
    },
    {
      id: 3,
      name: "Laptop",
      icon: Laptop,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      timeToday: 0.5,
      timeLimit: 0.5,
      isActive: false,
      lastUsed: "2 hours ago"
    },
    {
      id: 4,
      name: "TV",
      icon: Tv,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      timeToday: 0.0,
      timeLimit: 1.0,
      isActive: false,
      lastUsed: "Yesterday"
    }
  ],
  apps: [
    {
      id: 1,
      name: "Educational Games",
      category: "Educational",
      timeToday: 45,
      timeLimit: 60,
      icon: BookOpen,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      id: 2,
      name: "Video Calls",
      category: "Communication",
      timeToday: 30,
      timeLimit: 45,
      icon: Video,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    },
    {
      id: 3,
      name: "Entertainment",
      category: "Entertainment",
      timeToday: 60,
      timeLimit: 90,
      icon: PlayCircle,
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      id: 4,
      name: "Social Media",
      category: "Social",
      timeToday: 15,
      timeLimit: 30,
      icon: Users,
      color: "text-pink-500",
      bgColor: "bg-pink-50"
    }
  ],
  weeklyBreakdown: [
    { day: "Mon", time: 2.5, limit: 3.0 },
    { day: "Tue", time: 3.0, limit: 3.0 },
    { day: "Wed", time: 2.0, limit: 3.0 },
    { day: "Thu", time: 2.8, limit: 3.0 },
    { day: "Fri", time: 3.2, limit: 3.0 },
    { day: "Sat", time: 4.0, limit: 4.0 },
    { day: "Sun", time: 2.5, limit: 3.0 }
  ]
};

const safetyAlerts = [
  {
    id: 1,
    type: "warning",
    title: "Screen Time Limit Approaching",
    description: "You have 30 minutes left on your tablet today",
    time: "10 minutes ago",
    device: "Tablet",
    icon: AlertTriangle,
    color: "text-orange-600"
  },
  {
    id: 2,
    type: "success",
    title: "Healthy Break Taken",
    description: "Great job taking a 20-minute break from screens",
    time: "1 hour ago",
    device: "All Devices",
    icon: CheckCircle,
    color: "text-green-600"
  },
  {
    id: 3,
    type: "info",
    title: "Educational Content Detected",
    description: "Child is using educational apps - time counts as learning",
    time: "2 hours ago",
    device: "Tablet",
    icon: BookOpen,
    color: "text-blue-600"
  }
];

const ChildSafetyScreenTime = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState(1);

  const getUsagePercentage = (time: number, limit: number) => {
    return Math.min((time / limit) * 100, 100);
  };

  const getUsageColor = (time: number, limit: number) => {
    const percentage = (time / limit) * 100;
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 75) return 'text-orange-600';
    if (percentage >= 50) return 'text-yellow-600';
    return 'text-green-600';
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'success': return 'bg-green-100 text-green-800 border-green-200';
      case 'info': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Screen Time
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Monitor className="h-8 w-8 text-red-500" />
                  Screen Time Management
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Monitor and manage your child's screen time across all devices with 
                  safety-focused controls, educational content tracking, and healthy usage patterns.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Monitoring</span>
                      <div className={`w-3 h-3 rounded-full ${isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                    </div>
                    <Badge className={isMonitoring ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {isMonitoring ? 'ACTIVE' : 'PAUSED'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={() => setIsMonitoring(!isMonitoring)}
                    variant={isMonitoring ? 'destructive' : 'default'}
                  >
                    {isMonitoring ? 'Pause Monitoring' : 'Resume Monitoring'}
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
                <CardTitle className="text-sm font-medium">Today's Usage</CardTitle>
                <Clock className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{screenTimeData.totalToday}h</div>
                <p className="text-xs text-muted-foreground">
                  of {screenTimeData.dailyLimit}h limit
                </p>
                <Progress value={getUsagePercentage(screenTimeData.totalToday, screenTimeData.dailyLimit)} className="h-2 mt-2" />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Weekly Average</CardTitle>
                <BarChart3 className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{screenTimeData.weeklyAverage}h</div>
                <p className="text-xs text-muted-foreground">
                  per day this week
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Devices</CardTitle>
                <Monitor className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {screenTimeData.devices.filter(d => d.isActive).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  currently in use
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
                <div className="text-2xl font-bold">85%</div>
                <p className="text-xs text-muted-foreground">
                  healthy usage
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="devices">Devices</TabsTrigger>
            <TabsTrigger value="apps">Apps</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Weekly Breakdown */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-500" />
                      Weekly Breakdown
                    </CardTitle>
                    <CardDescription>
                      Screen time usage over the past week
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {screenTimeData.weeklyBreakdown.map((day, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium w-8">{day.day}</span>
                            <div className="flex-1">
                              <div className="flex justify-between text-xs mb-1">
                                <span>{day.time}h</span>
                                <span className="text-gray-500">{day.limit}h limit</span>
                              </div>
                              <Progress 
                                value={getUsagePercentage(day.time, day.limit)} 
                                className="h-2"
                              />
                            </div>
                          </div>
                          <Badge className={
                            day.time > day.limit ? 'bg-red-100 text-red-800' : 
                            day.time === day.limit ? 'bg-yellow-100 text-yellow-800' : 
                            'bg-green-100 text-green-800'
                          }>
                            {day.time > day.limit ? 'Over' : day.time === day.limit ? 'At Limit' : 'Good'}
                          </Badge>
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
                      Recent screen time safety notifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {safetyAlerts.map((alert) => (
                        <Alert key={alert.id} className={getAlertColor(alert.type)}>
                          <alert.icon className={`h-4 w-4 ${alert.color}`} />
                          <AlertDescription>
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-semibold">{alert.title}</h4>
                                <p className="text-sm">{alert.description}</p>
                                <p className="text-xs text-gray-500">{alert.device} • {alert.time}</p>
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

          <TabsContent value="devices" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {screenTimeData.devices.map((device) => (
                <motion.div key={device.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${device.bgColor}`}>
                          <device.icon className={`h-6 w-6 ${device.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{device.name}</CardTitle>
                          <CardDescription>
                            {device.isActive ? 'Currently Active' : 'Inactive'}
                          </CardDescription>
                        </div>
                        <Badge className={device.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                          {device.isActive ? 'ON' : 'OFF'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Usage Today:</span>
                          <span className={`text-sm font-semibold ${getUsageColor(device.timeToday, device.timeLimit)}`}>
                            {device.timeToday}h / {device.timeLimit}h
                          </span>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progress</span>
                            <span className="font-semibold">
                              {Math.round(getUsagePercentage(device.timeToday, device.timeLimit))}%
                            </span>
                          </div>
                          <Progress value={getUsagePercentage(device.timeToday, device.timeLimit)} className="h-2" />
                        </div>
                        
                        <div className="text-sm text-gray-500">
                          Last used: {device.lastUsed}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Manage Device
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="apps" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {screenTimeData.apps.map((app) => (
                <motion.div key={app.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${app.bgColor}`}>
                          <app.icon className={`h-6 w-6 ${app.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{app.name}</CardTitle>
                          <CardDescription>{app.category}</CardDescription>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">
                          {app.category}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Time Today:</span>
                          <span className={`text-sm font-semibold ${getUsageColor(app.timeToday, app.timeLimit)}`}>
                            {app.timeToday}m / {app.timeLimit}m
                          </span>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Progress</span>
                            <span className="font-semibold">
                              {Math.round(getUsagePercentage(app.timeToday, app.timeLimit))}%
                            </span>
                          </div>
                          <Progress value={getUsagePercentage(app.timeToday, app.timeLimit)} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        App Settings
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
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
                      Screen Time Limits
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Daily Limit</span>
                      <Select defaultValue="3">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 hour</SelectItem>
                          <SelectItem value="2">2 hours</SelectItem>
                          <SelectItem value="3">3 hours</SelectItem>
                          <SelectItem value="4">4 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Break Reminders</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Every 30 min
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Bedtime Mode</span>
                      <Button variant="outline" size="sm">
                        <Moon className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Educational Bonus</span>
                      <Button variant="outline" size="sm">
                        <BookOpen className="h-4 w-4 mr-2" />
                        +30 min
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
                      Safety Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Content Filtering</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Active
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Location Tracking</span>
                      <Button variant="outline" size="sm">
                        <MapPin className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Override</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Available
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Parental Controls</span>
                      <Button variant="outline" size="sm">
                        <Lock className="h-4 w-4 mr-2" />
                        Locked
                      </Button>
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

export default ChildSafetyScreenTime;
