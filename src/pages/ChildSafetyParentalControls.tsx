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
  PlayCircle as PlayCircleIcon2, Award as AwardIcon, Target as TargetIcon,
  Lock as LockIcon, Unlock, Key, UserCheck, UserX, Ban, CheckCircle2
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
import { Switch } from "@/components/ui/switch";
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

// Mock data for parental controls
const controlSettings = {
  screenTime: {
    enabled: true,
    dailyLimit: 2,
    bedtime: "8:00 PM",
    wakeTime: "7:00 AM",
    breakReminders: true,
    breakInterval: 30
  },
  contentFilter: {
    enabled: true,
    ageRating: "PG",
    blockedCategories: ["Violence", "Adult Content"],
    safeSearch: true,
    youtubeRestricted: true
  },
  location: {
    enabled: true,
    geofencing: true,
    safeZones: ["Home", "School", "Grandma's House"],
    alertRadius: 100
  },
  communication: {
    callRestrictions: true,
    allowedContacts: ["Mom", "Dad", "Grandma", "School"],
    blockedNumbers: [],
    textMonitoring: true
  },
  apps: {
    appApproval: true,
    blockedApps: ["TikTok", "Instagram"],
    allowedApps: ["Educational Games", "Reading Apps"],
    timeRestrictions: true
  }
};

const childProfiles = [
  {
    id: 1,
    name: "Emma",
    age: 8,
    avatar: "👧",
    isActive: true,
    lastActive: "2 hours ago",
    screenTime: 1.5,
    dailyLimit: 2,
    location: "Home",
    status: "Safe"
  },
  {
    id: 2,
    name: "Alex",
    age: 12,
    avatar: "👦",
    isActive: false,
    lastActive: "5 hours ago",
    screenTime: 2.0,
    dailyLimit: 3,
    location: "School",
    status: "Safe"
  }
];

const safetyAlerts = [
  {
    id: 1,
    type: "location",
    title: "Child left safe zone",
    description: "Emma has left the school area",
    time: "2:30 PM",
    severity: "medium",
    isRead: false
  },
  {
    id: 2,
    type: "screenTime",
    title: "Screen time limit reached",
    description: "Alex has reached his daily screen time limit",
    time: "4:15 PM",
    severity: "low",
    isRead: true
  },
  {
    id: 3,
    type: "content",
    title: "Inappropriate content blocked",
    description: "Blocked access to restricted website",
    time: "3:45 PM",
    severity: "high",
    isRead: false
  }
];

const ChildSafetyParentalControls = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [settings, setSettings] = useState(controlSettings);
  const [selectedChild, setSelectedChild] = useState(1);

  const updateSetting = (category: string, setting: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value
      }
    }));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Safe': return 'text-green-600 bg-green-100';
      case 'Warning': return 'text-yellow-600 bg-yellow-100';
      case 'Alert': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Parental Controls
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <LockIcon className="h-8 w-8 text-red-500" />
                  Parental Controls
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Comprehensive parental control settings to monitor and protect your child's 
                  digital and physical safety with customizable restrictions and alerts.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">Active</div>
                  <p className="text-sm text-muted-foreground">All controls enabled</p>
                </div>
                
                <Button variant="destructive" size="lg">
                  <Settings className="h-4 w-4 mr-2" />
                  Quick Settings
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Child Profiles */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {childProfiles.map((child) => (
            <motion.div key={child.id} variants={itemVariants}>
              <Card className={`hover:shadow-lg transition-shadow ${child.isActive ? 'border-green-200 bg-green-50' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-3xl">{child.avatar}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{child.name}</h3>
                      <p className="text-sm text-gray-600">Age {child.age}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(child.status)}>
                        {child.status}
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">
                        {child.isActive ? 'Online' : 'Offline'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Screen Time:</span>
                      <span>{child.screenTime}h / {child.dailyLimit}h</span>
                    </div>
                    <Progress value={(child.screenTime / child.dailyLimit) * 100} className="h-2" />
                    
                    <div className="flex justify-between text-sm">
                      <span>Location:</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {child.location}
                      </span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span>Last Active:</span>
                      <span>{child.lastActive}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="screenTime">Screen Time</TabsTrigger>
            <TabsTrigger value="content">Content Filter</TabsTrigger>
            <TabsTrigger value="location">Location</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Monitor className="h-5 w-5 text-blue-500" />
                      Screen Time Controls
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Enabled</span>
                      <Switch 
                        checked={settings.screenTime.enabled}
                        onCheckedChange={(checked) => updateSetting('screenTime', 'enabled', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Daily Limit</span>
                      <span className="font-semibold">{settings.screenTime.dailyLimit}h</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Bedtime</span>
                      <span className="font-semibold">{settings.screenTime.bedtime}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      Content Filter
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Enabled</span>
                      <Switch 
                        checked={settings.contentFilter.enabled}
                        onCheckedChange={(checked) => updateSetting('contentFilter', 'enabled', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Age Rating</span>
                      <Badge className="bg-blue-100 text-blue-800">
                        {settings.contentFilter.ageRating}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Safe Search</span>
                      <Switch 
                        checked={settings.contentFilter.safeSearch}
                        onCheckedChange={(checked) => updateSetting('contentFilter', 'safeSearch', checked)}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-purple-500" />
                      Location Tracking
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Enabled</span>
                      <Switch 
                        checked={settings.location.enabled}
                        onCheckedChange={(checked) => updateSetting('location', 'enabled', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Geofencing</span>
                      <Switch 
                        checked={settings.location.geofencing}
                        onCheckedChange={(checked) => updateSetting('location', 'geofencing', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Safe Zones</span>
                      <span className="font-semibold">{settings.location.safeZones.length}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="screenTime" className="space-y-6">
            <motion.div 
              className="max-w-4xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Monitor className="h-5 w-5 text-blue-500" />
                    Screen Time Controls
                  </CardTitle>
                  <CardDescription>
                    Manage your child's screen time with daily limits, bedtime restrictions, and break reminders.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium">Daily Time Limit (hours)</Label>
                      <Select 
                        value={settings.screenTime.dailyLimit.toString()} 
                        onValueChange={(value) => updateSetting('screenTime', 'dailyLimit', parseInt(value))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 hour</SelectItem>
                          <SelectItem value="2">2 hours</SelectItem>
                          <SelectItem value="3">3 hours</SelectItem>
                          <SelectItem value="4">4 hours</SelectItem>
                          <SelectItem value="5">5 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Bedtime</Label>
                      <Input
                        type="time"
                        value={settings.screenTime.bedtime}
                        onChange={(e) => updateSetting('screenTime', 'bedtime', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Wake Time</Label>
                      <Input
                        type="time"
                        value={settings.screenTime.wakeTime}
                        onChange={(e) => updateSetting('screenTime', 'wakeTime', e.target.value)}
                      />
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Break Interval (minutes)</Label>
                      <Select 
                        value={settings.screenTime.breakInterval.toString()} 
                        onValueChange={(value) => updateSetting('screenTime', 'breakInterval', parseInt(value))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="45">45 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch 
                      id="breakReminders"
                      checked={settings.screenTime.breakReminders}
                      onCheckedChange={(checked) => updateSetting('screenTime', 'breakReminders', checked)}
                    />
                    <Label htmlFor="breakReminders">Enable break reminders</Label>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <motion.div 
              className="max-w-4xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-500" />
                    Content Filtering
                  </CardTitle>
                  <CardDescription>
                    Control what content your child can access online and in apps.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium">Age Rating</Label>
                      <Select 
                        value={settings.contentFilter.ageRating} 
                        onValueChange={(value) => updateSetting('contentFilter', 'ageRating', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="G">G - General Audiences</SelectItem>
                          <SelectItem value="PG">PG - Parental Guidance</SelectItem>
                          <SelectItem value="PG-13">PG-13 - Parents Strongly Cautioned</SelectItem>
                          <SelectItem value="R">R - Restricted</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Blocked Categories</Label>
                      <div className="space-y-2">
                        {settings.contentFilter.blockedCategories.map((category, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm">{category}</span>
                            <Button size="sm" variant="outline">
                              <Trash className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                        <Button size="sm" variant="outline" className="w-full">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Category
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Switch 
                        id="safeSearch"
                        checked={settings.contentFilter.safeSearch}
                        onCheckedChange={(checked) => updateSetting('contentFilter', 'safeSearch', checked)}
                      />
                      <Label htmlFor="safeSearch">Enable Safe Search</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch 
                        id="youtubeRestricted"
                        checked={settings.contentFilter.youtubeRestricted}
                        onCheckedChange={(checked) => updateSetting('contentFilter', 'youtubeRestricted', checked)}
                      />
                      <Label htmlFor="youtubeRestricted">YouTube Restricted Mode</Label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="location" className="space-y-6">
            <motion.div 
              className="max-w-4xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-purple-500" />
                    Location Safety
                  </CardTitle>
                  <CardDescription>
                    Set up safe zones and location-based alerts to keep track of your child's whereabouts.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Switch 
                        id="locationEnabled"
                        checked={settings.location.enabled}
                        onCheckedChange={(checked) => updateSetting('location', 'enabled', checked)}
                      />
                      <Label htmlFor="locationEnabled">Enable Location Tracking</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch 
                        id="geofencing"
                        checked={settings.location.geofencing}
                        onCheckedChange={(checked) => updateSetting('location', 'geofencing', checked)}
                      />
                      <Label htmlFor="geofencing">Enable Geofencing</Label>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Safe Zones</Label>
                    <div className="space-y-2 mt-2">
                      {settings.location.safeZones.map((zone, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-green-50 rounded">
                          <span className="text-sm flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            {zone}
                          </span>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button size="sm" variant="outline" className="w-full">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Safe Zone
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Alert Radius (meters)</Label>
                    <Input
                      type="number"
                      value={settings.location.alertRadius}
                      onChange={(e) => updateSetting('location', 'alertRadius', parseInt(e.target.value))}
                      placeholder="100"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyAlerts.map((alert) => (
                <motion.div key={alert.id} variants={itemVariants}>
                  <Card className={`hover:shadow-lg transition-shadow ${!alert.isRead ? 'border-blue-200 bg-blue-50' : ''}`}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-lg ${
                          alert.type === 'location' ? 'bg-purple-100' :
                          alert.type === 'screenTime' ? 'bg-blue-100' :
                          'bg-red-100'
                        }`}>
                          {alert.type === 'location' ? <MapPin className="h-5 w-5 text-purple-600" /> :
                           alert.type === 'screenTime' ? <Monitor className="h-5 w-5 text-blue-600" /> :
                           <Shield className="h-5 w-5 text-red-600" />}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold">{alert.title}</h3>
                              <p className="text-sm text-gray-600">{alert.description}</p>
                            </div>
                            <div className="flex gap-2">
                              <Badge className={getSeverityColor(alert.severity)}>
                                {alert.severity}
                              </Badge>
                              {!alert.isRead && (
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>{alert.time}</span>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button size="sm" variant="outline">
                                <CheckCircle2 className="h-4 w-4 mr-1" />
                                Mark Read
                              </Button>
                            </div>
                          </div>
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

export default ChildSafetyParentalControls;
