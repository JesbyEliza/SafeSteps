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
  Video as VideoIcon, Play, Pause, Square, RotateCcw, Maximize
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

// Mock data for child safety video analysis
const videoAnalysis = [
  {
    id: 1,
    title: "Playground Safety Monitor",
    description: "Real-time monitoring of playground activities for safety compliance",
    status: "active",
    icon: PlayCircle,
    color: "text-green-500",
    bgColor: "bg-green-50",
    alerts: 3,
    accuracy: 94,
    lastAnalysis: "2 minutes ago",
    location: "School Playground"
  },
  {
    id: 2,
    title: "Home Safety Camera",
    description: "AI-powered home monitoring for child safety and security",
    status: "active",
    icon: Home,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    alerts: 1,
    accuracy: 96,
    lastAnalysis: "5 minutes ago",
    location: "Living Room"
  },
  {
    id: 3,
    title: "School Hallway Monitor",
    description: "Monitoring school corridors for safety and behavior analysis",
    status: "standby",
    icon: School,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    alerts: 0,
    accuracy: 92,
    lastAnalysis: "1 hour ago",
    location: "Main Hallway"
  },
  {
    id: 4,
    title: "Emergency Detection System",
    description: "Advanced AI system for detecting emergency situations",
    status: "active",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    alerts: 2,
    accuracy: 98,
    lastAnalysis: "30 seconds ago",
    location: "Multiple Zones"
  }
];

const safetyAlerts = [
  {
    id: 1,
    type: "warning",
    title: "Unsafe Playground Activity",
    description: "Child detected climbing on equipment in unsafe manner",
    time: "2 minutes ago",
    location: "Playground",
    severity: "medium",
    icon: AlertTriangle,
    color: "text-orange-600"
  },
  {
    id: 2,
    type: "info",
    title: "Safe Activity Detected",
    description: "Child playing safely in designated area",
    time: "5 minutes ago",
    location: "Home",
    severity: "low",
    icon: CheckCircle,
    color: "text-green-600"
  },
  {
    id: 3,
    type: "emergency",
    title: "Potential Fall Risk",
    description: "Child approaching edge of elevated surface",
    time: "10 minutes ago",
    location: "Playground",
    severity: "high",
    icon: AlertTriangle,
    color: "text-red-600"
  },
  {
    id: 4,
    type: "success",
    title: "Safety Protocol Followed",
    description: "Child properly using safety equipment",
    time: "15 minutes ago",
    location: "School",
    severity: "low",
    icon: CheckCircle,
    color: "text-green-600"
  }
];

const videoStats = {
  totalCameras: 4,
  activeCameras: 3,
  totalAlerts: 6,
  resolvedAlerts: 4,
  averageAccuracy: 95,
  uptime: "99.8%"
};

const ChildSafetyVideoAnalysis = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isLive, setIsLive] = useState(true);
  const [selectedCamera, setSelectedCamera] = useState(1);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    // Simulate real-time video analysis
    const interval = setInterval(() => {
      // Update analysis data
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'standby': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'emergency': return 'bg-red-100 text-red-800 border-red-200';
      case 'warning': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'info': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'success': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-orange-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Video Analysis
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <VideoIcon className="h-8 w-8 text-red-500" />
                  Safety Video Analysis
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  AI-powered video monitoring and analysis system designed for child safety, 
                  providing real-time alerts, behavior analysis, and emergency detection.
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
                      {isLive ? 'LIVE' : 'OFFLINE'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={() => setIsLive(!isLive)}
                    variant={isLive ? 'destructive' : 'default'}
                  >
                    {isLive ? 'Stop Monitoring' : 'Start Monitoring'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Video Feed */}
        <motion.div 
          className="mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <VideoIcon className="h-5 w-5 text-blue-500" />
                    Live Video Feed
                  </CardTitle>
                  <CardDescription>
                    Real-time safety monitoring and analysis
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    onClick={() => setIsRecording(!isRecording)}
                    variant={isRecording ? 'destructive' : 'default'}
                    size="sm"
                  >
                    {isRecording ? (
                      <>
                        <Square className="h-4 w-4 mr-2" />
                        Stop Recording
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Start Recording
                      </>
                    )}
                  </Button>
                  <Button variant="outline" size="sm">
                    <Maximize className="h-4 w-4 mr-2" />
                    Fullscreen
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <VideoIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-semibold">Live Video Feed</p>
                    <p className="text-sm opacity-75">AI Safety Analysis Active</p>
                    {isRecording && (
                      <div className="flex items-center justify-center gap-2 mt-4">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-sm">Recording...</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-500 text-white">
                    LIVE
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-green-500 text-white">
                    AI ACTIVE
                  </Badge>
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
                <CardTitle className="text-sm font-medium">Active Cameras</CardTitle>
                <VideoIcon className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{videoStats.activeCameras}/{videoStats.totalCameras}</div>
                <p className="text-xs text-muted-foreground">
                  Monitoring cameras
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Safety Alerts</CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{videoStats.totalAlerts}</div>
                <p className="text-xs text-muted-foreground">
                  Alerts generated
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">AI Accuracy</CardTitle>
                <Target className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{videoStats.averageAccuracy}%</div>
                <p className="text-xs text-muted-foreground">
                  Detection accuracy
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
                <Zap className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{videoStats.uptime}</div>
                <p className="text-xs text-muted-foreground">
                  System reliability
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="cameras">Cameras</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Recent Alerts */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                      Recent Safety Alerts
                    </CardTitle>
                    <CardDescription>
                      Latest safety alerts and notifications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {safetyAlerts.slice(0, 4).map((alert) => (
                        <Alert key={alert.id} className={getAlertColor(alert.type)}>
                          <alert.icon className={`h-4 w-4 ${alert.color}`} />
                          <AlertDescription>
                            <div className="flex items-center justify-between">
                              <div>
                                <h4 className="font-semibold">{alert.title}</h4>
                                <p className="text-sm">{alert.description}</p>
                                <p className="text-xs text-gray-500">{alert.location} • {alert.time}</p>
                              </div>
                              <Badge className={`${getSeverityColor(alert.severity).replace('text-', 'bg-').replace('-600', '-100')} ${getSeverityColor(alert.severity)} border-0`}>
                                {alert.severity}
                              </Badge>
                            </div>
                          </AlertDescription>
                        </Alert>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Camera Status */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <VideoIcon className="h-5 w-5 text-blue-500" />
                      Camera Status
                    </CardTitle>
                    <CardDescription>
                      Current status of all monitoring cameras
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {videoAnalysis.map((camera) => (
                        <div key={camera.id} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className={`p-2 rounded-lg ${camera.bgColor}`}>
                            <camera.icon className={`h-5 w-5 ${camera.color}`} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{camera.title}</h4>
                            <p className="text-xs text-gray-600">{camera.location}</p>
                            <p className="text-xs text-gray-500">{camera.lastAnalysis}</p>
                          </div>
                          <div className="text-right">
                            <Badge className={getStatusColor(camera.status)}>
                              {camera.status}
                            </Badge>
                            <div className="text-xs text-gray-500 mt-1">
                              {camera.accuracy}% accuracy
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

          <TabsContent value="cameras" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {videoAnalysis.map((camera) => (
                <motion.div key={camera.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${camera.bgColor}`}>
                          <camera.icon className={`h-6 w-6 ${camera.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{camera.title}</CardTitle>
                          <CardDescription>{camera.description}</CardDescription>
                        </div>
                        <Badge className={getStatusColor(camera.status)}>
                          {camera.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Location:</span>
                            <span className="font-semibold ml-1">{camera.location}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Alerts:</span>
                            <span className="font-semibold ml-1">{camera.alerts}</span>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Accuracy</span>
                            <span className="font-semibold">{camera.accuracy}%</span>
                          </div>
                          <Progress value={camera.accuracy} className="h-2" />
                        </div>
                        
                        <div className="text-sm text-gray-500">
                          Last analysis: {camera.lastAnalysis}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Configure Camera
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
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
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${alert.color.replace('text-', 'bg-').replace('-600', '-50')}`}>
                          <alert.icon className={`h-6 w-6 ${alert.color}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">{alert.title}</h3>
                            <Badge className={`${getSeverityColor(alert.severity).replace('text-', 'bg-').replace('-600', '-100')} ${getSeverityColor(alert.severity)} border-0`}>
                              {alert.severity}
                            </Badge>
                            <span className="text-sm text-gray-500">{alert.time}</span>
                          </div>
                          <p className="text-gray-700 mb-2">{alert.description}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>Location: {alert.location}</span>
                            <span>Type: {alert.type}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Resolve
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </div>
                      </div>
                    </CardContent>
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
                      Video Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Recording Quality</span>
                      <Select defaultValue="hd">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sd">SD</SelectItem>
                          <SelectItem value="hd">HD</SelectItem>
                          <SelectItem value="fhd">Full HD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Motion Detection</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Night Vision</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Audio Recording</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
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
                      <span className="text-sm">Emergency Detection</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Active
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Auto-Alerts</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Privacy Mode</span>
                      <Button variant="outline" size="sm">
                        <Lock className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Data Retention</span>
                      <Select defaultValue="30">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="7">7 days</SelectItem>
                          <SelectItem value="30">30 days</SelectItem>
                          <SelectItem value="90">90 days</SelectItem>
                        </SelectContent>
                      </Select>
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

export default ChildSafetyVideoAnalysis;
