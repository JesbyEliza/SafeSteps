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
  TreePine, Sun, Cloud, Wind, Droplets, Thermometer, Compass, Map,
  Moon, Bed, Pillow, Zzz, Activity as ActivityIcon, Heart as HeartIcon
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

// Mock data for child safety sleep analysis
const sleepData = {
  lastNight: {
    bedtime: "8:30 PM",
    wakeTime: "6:30 AM",
    totalSleep: 10.0,
    sleepEfficiency: 92,
    deepSleep: 2.5,
    lightSleep: 5.0,
    remSleep: 2.5,
    awakenings: 1,
    quality: "excellent"
  },
  weeklyAverage: {
    totalSleep: 9.5,
    bedtime: "8:45 PM",
    wakeTime: "6:45 AM",
    sleepEfficiency: 89,
    quality: "good"
  },
  sleepGoals: {
    targetBedtime: "8:30 PM",
    targetWakeTime: "6:30 AM",
    targetSleep: 10.0,
    targetEfficiency: 90
  },
  weeklyBreakdown: [
    { day: "Mon", bedtime: "8:30 PM", wakeTime: "6:30 AM", totalSleep: 10.0, quality: "excellent" },
    { day: "Tue", bedtime: "8:45 PM", wakeTime: "6:45 AM", totalSleep: 10.0, quality: "excellent" },
    { day: "Wed", bedtime: "9:00 PM", wakeTime: "6:30 AM", totalSleep: 9.5, quality: "good" },
    { day: "Thu", bedtime: "8:15 PM", wakeTime: "6:15 AM", totalSleep: 10.0, quality: "excellent" },
    { day: "Fri", bedtime: "9:15 PM", wakeTime: "7:00 AM", totalSleep: 9.75, quality: "good" },
    { day: "Sat", bedtime: "9:30 PM", wakeTime: "7:30 AM", totalSleep: 10.0, quality: "excellent" },
    { day: "Sun", bedtime: "8:45 PM", wakeTime: "6:45 AM", totalSleep: 10.0, quality: "excellent" }
  ],
  sleepStages: [
    { stage: "Deep Sleep", duration: 2.5, percentage: 25, color: "text-blue-600", bgColor: "bg-blue-100" },
    { stage: "Light Sleep", duration: 5.0, percentage: 50, color: "text-green-600", bgColor: "bg-green-100" },
    { stage: "REM Sleep", duration: 2.5, percentage: 25, color: "text-purple-600", bgColor: "bg-purple-100" }
  ],
  sleepTips: [
    {
      id: 1,
      title: "Consistent Bedtime",
      description: "Go to bed at the same time every night to regulate your sleep cycle",
      icon: Clock,
      color: "text-blue-500"
    },
    {
      id: 2,
      title: "Screen-Free Hour",
      description: "Avoid screens 1 hour before bedtime for better sleep quality",
      icon: Monitor,
      color: "text-red-500"
    },
    {
      id: 3,
      title: "Comfortable Environment",
      description: "Keep your room cool, dark, and quiet for optimal sleep",
      icon: Bed,
      color: "text-purple-500"
    },
    {
      id: 4,
      title: "Relaxing Routine",
      description: "Develop a calming bedtime routine like reading or gentle music",
      icon: Moon,
      color: "text-indigo-500"
    }
  ],
  sleepAlerts: [
    {
      id: 1,
      type: "success",
      title: "Great Sleep Quality",
      description: "Last night's sleep was excellent with 92% efficiency",
      time: "This morning",
      icon: CheckCircle,
      color: "text-green-600"
    },
    {
      id: 2,
      type: "info",
      title: "Consistent Bedtime",
      description: "You've maintained your bedtime routine for 5 days straight",
      time: "Yesterday",
      icon: Clock,
      color: "text-blue-600"
    },
    {
      id: 3,
      type: "warning",
      title: "Late Bedtime Alert",
      description: "Consider going to bed earlier to meet your sleep goals",
      time: "2 days ago",
      icon: AlertTriangle,
      color: "text-orange-600"
    }
  ]
};

const ChildSafetySleepAnalysis = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isSleeping, setIsSleeping] = useState(false);
  const [sleepTimer, setSleepTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSleeping) {
      interval = setInterval(() => {
        setSleepTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSleeping]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-green-600';
      case 'good': return 'text-blue-600';
      case 'fair': return 'text-yellow-600';
      case 'poor': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getQualityBgColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'bg-green-100';
      case 'good': return 'bg-blue-100';
      case 'fair': return 'bg-yellow-100';
      case 'poor': return 'bg-red-100';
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

  const startSleep = () => {
    setIsSleeping(true);
    setSleepTimer(0);
  };

  const stopSleep = () => {
    setIsSleeping(false);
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Sleep Analysis
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Moon className="h-8 w-8 text-red-500" />
                  Sleep Analysis
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Monitor and analyze your child's sleep patterns with safety-focused tracking, 
                  sleep quality assessment, and healthy sleep habit development.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Sleep Status</span>
                      <div className={`w-3 h-3 rounded-full ${isSleeping ? 'bg-blue-500 animate-pulse' : 'bg-gray-400'}`} />
                    </div>
                    <Badge className={isSleeping ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}>
                      {isSleeping ? 'SLEEPING' : 'AWAKE'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={isSleeping ? stopSleep : startSleep}
                    variant={isSleeping ? 'destructive' : 'default'}
                  >
                    {isSleeping ? 'Wake Up' : 'Go to Sleep'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sleep Timer */}
        {isSleeping && (
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="text-center bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-4xl font-bold text-blue-600">
                    {formatTime(sleepTimer)}
                  </div>
                  <div className="text-lg text-blue-700">
                    Sleep session in progress
                  </div>
                  <div className="flex justify-center gap-4">
                    <Button onClick={stopSleep} variant="destructive">
                      <Sun className="h-4 w-4 mr-2" />
                      Wake Up
                    </Button>
                    <Button onClick={() => setSleepTimer(0)} variant="outline">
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
                <CardTitle className="text-sm font-medium">Last Night's Sleep</CardTitle>
                <Moon className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{sleepData.lastNight.totalSleep}h</div>
                <p className="text-xs text-muted-foreground">
                  {sleepData.lastNight.bedtime} - {sleepData.lastNight.wakeTime}
                </p>
                <Progress value={sleepData.lastNight.sleepEfficiency} className="h-2 mt-2" />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sleep Quality</CardTitle>
                <Star className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold capitalize">{sleepData.lastNight.quality}</div>
                <p className="text-xs text-muted-foreground">
                  {sleepData.lastNight.sleepEfficiency}% efficiency
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Weekly Average</CardTitle>
                <BarChart3 className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{sleepData.weeklyAverage.totalSleep}h</div>
                <p className="text-xs text-muted-foreground">
                  per night this week
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sleep Score</CardTitle>
                <Heart className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">88%</div>
                <p className="text-xs text-muted-foreground">
                  overall health
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="tips">Sleep Tips</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Sleep Stages */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-500" />
                      Sleep Stages (Last Night)
                    </CardTitle>
                    <CardDescription>
                      Breakdown of sleep stages and duration
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {sleepData.sleepStages.map((stage, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${stage.bgColor}`}></div>
                            <span className="text-sm font-medium">{stage.stage}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold">{stage.duration}h</div>
                            <div className="text-xs text-gray-500">{stage.percentage}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Sleep Alerts */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                      Sleep Insights
                    </CardTitle>
                    <CardDescription>
                      Recent sleep analysis and recommendations
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {sleepData.sleepAlerts.map((alert) => (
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

          <TabsContent value="analysis" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {sleepData.weeklyBreakdown.map((day, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="text-lg font-semibold w-12">{day.day}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-2">
                              <span className="text-sm text-gray-600">Bedtime: {day.bedtime}</span>
                              <span className="text-sm text-gray-600">Wake: {day.wakeTime}</span>
                              <span className="text-sm font-semibold">{day.totalSleep}h sleep</span>
                            </div>
                            <Progress value={day.totalSleep * 10} className="h-2" />
                          </div>
                        </div>
                        <Badge className={`${getQualityBgColor(day.quality)} ${getQualityColor(day.quality)} border-0`}>
                          {day.quality}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="tips" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {sleepData.sleepTips.map((tip) => (
                <motion.div key={tip.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${tip.color.replace('text-', 'bg-').replace('-500', '-50')}`}>
                          <tip.icon className={`h-6 w-6 ${tip.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{tip.title}</CardTitle>
                          <CardDescription>{tip.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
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
                      Sleep Goals
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Target Bedtime</span>
                      <Select defaultValue="8:30">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="8:00">8:00 PM</SelectItem>
                          <SelectItem value="8:15">8:15 PM</SelectItem>
                          <SelectItem value="8:30">8:30 PM</SelectItem>
                          <SelectItem value="8:45">8:45 PM</SelectItem>
                          <SelectItem value="9:00">9:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Target Wake Time</span>
                      <Select defaultValue="6:30">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="6:00">6:00 AM</SelectItem>
                          <SelectItem value="6:15">6:15 AM</SelectItem>
                          <SelectItem value="6:30">6:30 AM</SelectItem>
                          <SelectItem value="6:45">6:45 AM</SelectItem>
                          <SelectItem value="7:00">7:00 AM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sleep Reminders</span>
                      <Button variant="outline" size="sm">
                        <Bell className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sleep Tracking</span>
                      <Button variant="outline" size="sm">
                        <Activity className="h-4 w-4 mr-2" />
                        Active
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
                      <span className="text-sm">Sleep Monitoring</span>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Alerts</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Active
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Parent Notifications</span>
                      <Button variant="outline" size="sm">
                        <Phone className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Data Privacy</span>
                      <Button variant="outline" size="sm">
                        <Lock className="h-4 w-4 mr-2" />
                        Protected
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

export default ChildSafetySleepAnalysis;
