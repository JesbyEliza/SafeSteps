import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, User, Home, School, Activity, Heart, Clock, Users, 
  PlayCircle, BarChart3, AlertTriangle, CheckCircle, Star,
  Camera, Mic, Phone, MapPin, Wifi, Battery, Zap, Eye, Lock,
  Target, TrendingUp, Award, Calendar, BookOpen, Gamepad2,
  Trophy, Medal, Crown, Gem, Sparkles, Flame, Zap as ZapIcon,
  Plus, Edit, Trash2, Bell, BellOff, Timer, Sunrise, Sunset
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

// Mock data for child safety schedule
const safetySchedule = [
  {
    id: 1,
    title: "Morning Safety Check",
    description: "Complete daily safety routine and health check",
    time: "08:00",
    duration: 15,
    category: "routine",
    icon: Sunrise,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    priority: "high",
    completed: true,
    location: "Home",
    reminders: true
  },
  {
    id: 2,
    title: "School Safety Walk",
    description: "Walk to school with safety awareness",
    time: "08:30",
    duration: 20,
    category: "transport",
    icon: School,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    priority: "high",
    completed: true,
    location: "School Route",
    reminders: true
  },
  {
    id: 3,
    title: "Safety Education Class",
    description: "Learn about emergency procedures and safety rules",
    time: "10:00",
    duration: 45,
    category: "education",
    icon: BookOpen,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    priority: "medium",
    completed: false,
    location: "School",
    reminders: true
  },
  {
    id: 4,
    title: "Safe Physical Activity",
    description: "Supervised physical activities and games",
    time: "14:00",
    duration: 30,
    category: "fitness",
    icon: Activity,
    color: "text-green-500",
    bgColor: "bg-green-50",
    priority: "medium",
    completed: false,
    location: "Playground",
    reminders: true
  },
  {
    id: 5,
    title: "Emergency Drill Practice",
    description: "Practice fire drill and emergency procedures",
    time: "15:30",
    duration: 20,
    category: "emergency",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    priority: "high",
    completed: false,
    location: "School",
    reminders: true
  },
  {
    id: 6,
    title: "Screen Time Break",
    description: "Take a break from screens and do outdoor activities",
    time: "16:00",
    duration: 60,
    category: "wellness",
    icon: Eye,
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    priority: "low",
    completed: false,
    location: "Home",
    reminders: true
  },
  {
    id: 7,
    title: "Evening Safety Review",
    description: "Review the day's safety activities and plan tomorrow",
    time: "19:00",
    duration: 15,
    category: "routine",
    icon: Sunset,
    color: "text-indigo-500",
    bgColor: "bg-indigo-50",
    priority: "medium",
    completed: false,
    location: "Home",
    reminders: true
  }
];

const weeklySchedule = [
  { day: 'Monday', activities: 7, completed: 2, safetyScore: 85 },
  { day: 'Tuesday', activities: 6, completed: 5, safetyScore: 92 },
  { day: 'Wednesday', activities: 8, completed: 6, safetyScore: 88 },
  { day: 'Thursday', activities: 7, completed: 4, safetyScore: 90 },
  { day: 'Friday', activities: 6, completed: 3, safetyScore: 87 },
  { day: 'Saturday', activities: 4, completed: 2, safetyScore: 82 },
  { day: 'Sunday', activities: 3, completed: 1, safetyScore: 78 }
];

const ChildSafetySchedule = () => {
  const [activeTab, setActiveTab] = useState("today");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isLive, setIsLive] = useState(true);
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [newActivity, setNewActivity] = useState({
    title: '',
    description: '',
    time: '',
    duration: 30,
    category: 'routine',
    priority: 'medium',
    location: '',
    reminders: true
  });

  const [schedule, setSchedule] = useState(safetySchedule);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setSchedule(prev => prev.map(activity => {
        const currentTime = new Date();
        const activityTime = new Date();
        const [hours, minutes] = activity.time.split(':');
        activityTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        
        // Auto-complete activities that are past their time
        if (currentTime > activityTime && !activity.completed) {
          return { ...activity, completed: true };
        }
        return activity;
      }));
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'routine': return Clock;
      case 'transport': return School;
      case 'education': return BookOpen;
      case 'fitness': return Activity;
      case 'emergency': return AlertTriangle;
      case 'wellness': return Eye;
      case 'social': return Users;
      default: return Calendar;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTimeStatus = (time: string) => {
    const currentTime = new Date();
    const activityTime = new Date();
    const [hours, minutes] = time.split(':');
    activityTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    const diffMinutes = (activityTime.getTime() - currentTime.getTime()) / (1000 * 60);
    
    if (diffMinutes < 0) return { status: 'past', color: 'text-gray-500' };
    if (diffMinutes < 15) return { status: 'soon', color: 'text-orange-500' };
    if (diffMinutes < 60) return { status: 'upcoming', color: 'text-blue-500' };
    return { status: 'later', color: 'text-gray-600' };
  };

  const toggleActivityCompletion = (id: number) => {
    setSchedule(prev => prev.map(activity => 
      activity.id === id ? { ...activity, completed: !activity.completed } : activity
    ));
  };

  const addNewActivity = () => {
    const newId = Math.max(...schedule.map(a => a.id)) + 1;
    const activity = {
      ...newActivity,
      id: newId,
      icon: getCategoryIcon(newActivity.category),
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    };
    setSchedule(prev => [...prev, activity]);
    setNewActivity({
      title: '',
      description: '',
      time: '',
      duration: 30,
      category: 'routine',
      priority: 'medium',
      location: '',
      reminders: true
    });
    setShowAddActivity(false);
  };

  const completedActivities = schedule.filter(a => a.completed).length;
  const totalActivities = schedule.length;
  const completionRate = Math.round((completedActivities / totalActivities) * 100);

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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Schedule
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Calendar className="h-8 w-8 text-red-500" />
                  Safety Schedule
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Manage your child's daily safety activities, routines, and emergency preparedness 
                  with a structured schedule and real-time monitoring.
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
                <CardTitle className="text-sm font-medium">Today's Activities</CardTitle>
                <Calendar className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalActivities}</div>
                <p className="text-xs text-muted-foreground">
                  Safety activities scheduled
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
                <div className="text-2xl font-bold">{completedActivities}</div>
                <p className="text-xs text-muted-foreground">
                  Activities completed
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{completionRate}%</div>
                <Progress value={completionRate} className="h-2 mt-1" />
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
                <div className="text-2xl font-bold">92</div>
                <p className="text-xs text-muted-foreground">
                  Overall safety rating
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="today">Today's Schedule</TabsTrigger>
            <TabsTrigger value="week">Weekly View</TabsTrigger>
            <TabsTrigger value="add">Add Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {schedule.map((activity, index) => {
                const timeStatus = getTimeStatus(activity.time);
                const CategoryIcon = getCategoryIcon(activity.category);
                
                return (
                  <motion.div key={activity.id} variants={itemVariants}>
                    <Card className={`hover:shadow-lg transition-shadow ${activity.completed ? 'opacity-75' : ''}`}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-lg ${activity.bgColor}`}>
                            <activity.icon className={`h-6 w-6 ${activity.color}`} />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{activity.title}</h3>
                              <Badge className={getPriorityColor(activity.priority)}>
                                {activity.priority}
                              </Badge>
                              {activity.completed && (
                                <Badge className="bg-green-100 text-green-800">
                                  Completed
                                </Badge>
                              )}
                            </div>
                            
                            <p className="text-gray-600 mb-2">{activity.description}</p>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {activity.time} ({activity.duration} min)
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {activity.location}
                              </div>
                              <div className="flex items-center gap-1">
                                <CategoryIcon className="h-4 w-4" />
                                {activity.category}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <div className={`text-lg font-bold ${timeStatus.color}`}>
                                {activity.time}
                              </div>
                              <div className="text-xs text-gray-500 capitalize">
                                {timeStatus.status}
                              </div>
                            </div>
                            
                            <Button
                              onClick={() => toggleActivityCompletion(activity.id)}
                              variant={activity.completed ? "outline" : "default"}
                              size="sm"
                            >
                              {activity.completed ? (
                                <CheckCircle className="h-4 w-4" />
                              ) : (
                                <Clock className="h-4 w-4" />
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </TabsContent>

          <TabsContent value="week" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {weeklySchedule.map((day, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-blue-500" />
                        {day.day}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Activities:</span>
                            <span className="font-semibold ml-1">{day.activities}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Completed:</span>
                            <span className="font-semibold ml-1">{day.completed}</span>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Safety Score</span>
                            <span className="font-semibold">{day.safetyScore}%</span>
                          </div>
                          <Progress value={day.safetyScore} className="h-2" />
                        </div>
                        
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {Math.round((day.completed / day.activities) * 100)}%
                          </div>
                          <p className="text-xs text-gray-600">Completion Rate</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="add" className="space-y-6">
            <motion.div 
              className="max-w-2xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5 text-green-500" />
                    Add New Safety Activity
                  </CardTitle>
                  <CardDescription>
                    Create a new safety activity for your child's schedule
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Activity Title</Label>
                      <Input
                        id="title"
                        value={newActivity.title}
                        onChange={(e) => setNewActivity(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="e.g., Morning Safety Check"
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Time</Label>
                      <Input
                        id="time"
                        type="time"
                        value={newActivity.time}
                        onChange={(e) => setNewActivity(prev => ({ ...prev, time: e.target.value }))}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Input
                      id="description"
                      value={newActivity.description}
                      onChange={(e) => setNewActivity(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe the safety activity"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="duration">Duration (minutes)</Label>
                      <Input
                        id="duration"
                        type="number"
                        value={newActivity.duration}
                        onChange={(e) => setNewActivity(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={newActivity.category}
                        onValueChange={(value) => setNewActivity(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="routine">Routine</SelectItem>
                          <SelectItem value="emergency">Emergency</SelectItem>
                          <SelectItem value="fitness">Fitness</SelectItem>
                          <SelectItem value="education">Education</SelectItem>
                          <SelectItem value="wellness">Wellness</SelectItem>
                          <SelectItem value="social">Social</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="priority">Priority</Label>
                      <Select
                        value={newActivity.priority}
                        onValueChange={(value) => setNewActivity(prev => ({ ...prev, priority: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={newActivity.location}
                      onChange={(e) => setNewActivity(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="e.g., Home, School, Playground"
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={addNewActivity} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Activity
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-blue-500" />
                      Notification Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Activity Reminders</span>
                      <Button variant="outline" size="sm">
                        <Bell className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Alerts</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Progress Updates</span>
                      <Button variant="outline" size="sm">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Enabled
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
                      <span className="text-sm">Auto-complete Past Activities</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Mode</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Disabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Location Tracking</span>
                      <Button variant="outline" size="sm">
                        <MapPin className="h-4 w-4 mr-2" />
                        Enabled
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

export default ChildSafetySchedule;
