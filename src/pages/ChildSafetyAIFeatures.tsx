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
  Eye as EyeIcon, BookOpen as BookOpenIcon, Lightbulb, Code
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

// Mock data for child safety AI features
const aiFeatures = [
  {
    id: 1,
    name: "Safety Voice Assistant",
    description: "AI-powered voice assistant for child safety guidance and emergency response",
    icon: Mic,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    status: "active",
    category: "voice",
    features: ["Emergency detection", "Safety reminders", "Voice commands", "Multi-language support"],
    accuracy: 95
  },
  {
    id: 2,
    name: "Smart Video Analysis",
    description: "Real-time video monitoring with AI safety detection and alerts",
    icon: Video,
    color: "text-green-500",
    bgColor: "bg-green-50",
    status: "active",
    category: "video",
    features: ["Fall detection", "Stranger alert", "Safe zone monitoring", "Activity recognition"],
    accuracy: 92
  },
  {
    id: 3,
    name: "AI Safety Coach",
    description: "Intelligent chatbot providing personalized safety advice and guidance",
    icon: MessageSquare,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    status: "active",
    category: "chat",
    features: ["Safety Q&A", "Emergency procedures", "Habit tracking", "Parental guidance"],
    accuracy: 88
  },
  {
    id: 4,
    name: "Safety Analytics",
    description: "AI-powered insights and recommendations for child safety optimization",
    icon: BarChart3,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    status: "active",
    category: "analytics",
    features: ["Risk assessment", "Pattern analysis", "Predictive alerts", "Safety scoring"],
    accuracy: 90
  },
  {
    id: 5,
    name: "Emergency AI Response",
    description: "Automated emergency detection and response system",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    status: "standby",
    category: "emergency",
    features: ["Crisis detection", "Auto-alerts", "Emergency contacts", "Location tracking"],
    accuracy: 98
  },
  {
    id: 6,
    name: "Learning AI Tutor",
    description: "AI tutor for safety education and skill development",
    icon: BookOpen,
    color: "text-indigo-500",
    bgColor: "bg-indigo-50",
    status: "active",
    category: "education",
    features: ["Safety lessons", "Interactive quizzes", "Progress tracking", "Adaptive learning"],
    accuracy: 85
  }
];

const aiStats = {
  totalFeatures: 6,
  activeFeatures: 5,
  averageAccuracy: 91,
  totalInteractions: 1250,
  safetyAlerts: 23,
  emergencyResponses: 2
};

const recentActivity = [
  {
    id: 1,
    feature: "Safety Voice Assistant",
    action: "Detected emergency phrase",
    time: "2 minutes ago",
    status: "success",
    icon: Mic,
    color: "text-green-600"
  },
  {
    id: 2,
    feature: "Smart Video Analysis",
    action: "Identified safe activity",
    time: "5 minutes ago",
    status: "info",
    icon: Video,
    color: "text-blue-600"
  },
  {
    id: 3,
    feature: "AI Safety Coach",
    action: "Provided safety advice",
    time: "10 minutes ago",
    status: "success",
    icon: MessageSquare,
    color: "text-green-600"
  },
  {
    id: 4,
    feature: "Emergency AI Response",
    action: "Alerted parents",
    time: "15 minutes ago",
    status: "warning",
    icon: AlertTriangle,
    color: "text-orange-600"
  }
];

const ChildSafetyAIFeatures = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isLive, setIsLive] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'standby': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 95) return 'text-green-600';
    if (accuracy >= 90) return 'text-blue-600';
    if (accuracy >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredFeatures = aiFeatures.filter(feature => {
    if (selectedCategory === "all") return true;
    return feature.category === selectedCategory;
  });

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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety AI Features
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Brain className="h-8 w-8 text-red-500" />
                  AI Safety Features
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Advanced AI-powered safety features designed specifically for child protection, 
                  including voice assistance, video analysis, and intelligent monitoring systems.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">AI Status</span>
                      <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                    </div>
                    <Badge className={isLive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {isLive ? 'ACTIVE' : 'STANDBY'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={() => setIsLive(!isLive)}
                    variant={isLive ? 'destructive' : 'default'}
                  >
                    {isLive ? 'Disable AI' : 'Enable AI'}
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
                <CardTitle className="text-sm font-medium">AI Features</CardTitle>
                <Brain className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{aiStats.totalFeatures}</div>
                <p className="text-xs text-muted-foreground">
                  Available features
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{aiStats.activeFeatures}</div>
                <p className="text-xs text-muted-foreground">
                  Currently running
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Accuracy</CardTitle>
                <Target className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{aiStats.averageAccuracy}%</div>
                <p className="text-xs text-muted-foreground">
                  Average AI accuracy
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Safety Alerts</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{aiStats.safetyAlerts}</div>
                <p className="text-xs text-muted-foreground">
                  Alerts generated
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="features">AI Features</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Recent Activity */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-blue-500" />
                      Recent AI Activity
                    </CardTitle>
                    <CardDescription>
                      Latest AI safety interactions and responses
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className={`p-2 rounded-lg ${activity.color.replace('text-', 'bg-').replace('-600', '-50')}`}>
                            <activity.icon className={`h-4 w-4 ${activity.color}`} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{activity.feature}</h4>
                            <p className="text-xs text-gray-600">{activity.action}</p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                          <Badge className={activity.status === 'success' ? 'bg-green-100 text-green-800' : 
                                            activity.status === 'warning' ? 'bg-yellow-100 text-yellow-800' : 
                                            'bg-blue-100 text-blue-800'}>
                            {activity.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* AI Performance */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-purple-500" />
                      AI Performance
                    </CardTitle>
                    <CardDescription>
                      Overall AI system performance metrics
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">{aiStats.averageAccuracy}%</div>
                        <p className="text-sm text-gray-600">Overall Accuracy</p>
                        <Progress value={aiStats.averageAccuracy} className="h-2 mt-2" />
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Interactions:</span>
                          <span className="font-semibold ml-1">{aiStats.totalInteractions}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Alerts:</span>
                          <span className="font-semibold ml-1">{aiStats.safetyAlerts}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Emergencies:</span>
                          <span className="font-semibold ml-1">{aiStats.emergencyResponses}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Uptime:</span>
                          <span className="font-semibold ml-1">99.9%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="features" className="space-y-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
              >
                All Features
              </Button>
              <Button
                variant={selectedCategory === "voice" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("voice")}
              >
                Voice
              </Button>
              <Button
                variant={selectedCategory === "video" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("video")}
              >
                Video
              </Button>
              <Button
                variant={selectedCategory === "chat" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("chat")}
              >
                Chat
              </Button>
              <Button
                variant={selectedCategory === "analytics" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("analytics")}
              >
                Analytics
              </Button>
              <Button
                variant={selectedCategory === "emergency" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("emergency")}
              >
                Emergency
              </Button>
              <Button
                variant={selectedCategory === "education" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("education")}
              >
                Education
              </Button>
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {filteredFeatures.map((feature) => (
                <motion.div key={feature.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${feature.bgColor}`}>
                          <feature.icon className={`h-6 w-6 ${feature.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{feature.name}</CardTitle>
                          <CardDescription>{feature.description}</CardDescription>
                        </div>
                        <Badge className={getStatusColor(feature.status)}>
                          {feature.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Accuracy:</span>
                          <span className={`text-sm font-semibold ${getAccuracyColor(feature.accuracy)}`}>
                            {feature.accuracy}%
                          </span>
                        </div>
                        
                        <div className="space-y-2">
                          <h4 className="font-semibold text-sm">Key Features:</h4>
                          <ul className="text-xs space-y-1">
                            {feature.features.map((feat, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                {feat}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Configure
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {recentActivity.map((activity) => (
                <motion.div key={activity.id} variants={itemVariants}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${activity.color.replace('text-', 'bg-').replace('-600', '-50')}`}>
                          <activity.icon className={`h-6 w-6 ${activity.color}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">{activity.feature}</h3>
                            <Badge className={activity.status === 'success' ? 'bg-green-100 text-green-800' : 
                                              activity.status === 'warning' ? 'bg-yellow-100 text-yellow-800' : 
                                              'bg-blue-100 text-blue-800'}>
                              {activity.status}
                            </Badge>
                          </div>
                          <p className="text-gray-600 mb-2">{activity.action}</p>
                          <p className="text-sm text-gray-500">{activity.time}</p>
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
                      AI Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Voice Recognition</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Video Analysis</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Detection</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Standby
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Learning Mode</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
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
                      <span className="text-sm">Data Collection</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Limited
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
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ChildSafetyAIFeatures;
