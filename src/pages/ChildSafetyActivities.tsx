import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, User, Home, School, Activity, Heart, Clock, Users, 
  PlayCircle, BarChart3, AlertTriangle, CheckCircle, Star,
  Camera, Mic, Phone, MapPin, Wifi, Battery, Zap, Eye, Lock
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
      staggerUserren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

// Mock data for child safety activities
const safetyActivities = [
  {
    id: 1,
    name: "Safety Workout",
    description: "Safe physical activities with real-time monitoring",
    icon: Activity,
    color: "text-red-500",
    bgColor: "bg-red-50",
    participants: 12,
    duration: "30 min",
    difficulty: "Easy",
    safetyLevel: "High",
    features: ["Real-time monitoring", "Safety alerts", "Progress tracking"],
    path: "/child-safety-workout"
  },
  {
    id: 2,
    name: "Safety Stats Dashboard",
    description: "Comprehensive analytics and monitoring dashboard",
    icon: BarChart3,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    participants: 8,
    duration: "Live",
    difficulty: "Medium",
    safetyLevel: "High",
    features: ["Live metrics", "Historical data", "Safety scoring"],
    path: "/child-safety-stats-dashboard"
  },
  {
    id: 3,
    name: "Emergency Drills",
    description: "Practice emergency preparedness and safety procedures",
    icon: AlertTriangle,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    participants: 15,
    duration: "15 min",
    difficulty: "Easy",
    safetyLevel: "Critical",
    features: ["Fire drill practice", "Emergency contacts", "Safety protocols"],
    path: "/emergency-drills"
  },
  {
    id: 4,
    name: "Safety Education",
    description: "Interactive learning about safety and wellness",
    icon: School,
    color: "text-green-500",
    bgColor: "bg-green-50",
    participants: 20,
    duration: "45 min",
    difficulty: "Easy",
    safetyLevel: "High",
    features: ["Educational content", "Interactive quizzes", "Safety tips"],
    path: "/safety-education"
  },
  {
    id: 5,
    name: "Location Safety",
    description: "Monitor and manage location-based safety features",
    icon: MapPin,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    participants: 5,
    duration: "Live",
    difficulty: "Medium",
    safetyLevel: "High",
    features: ["Geofencing", "Location tracking", "Safe zones"],
    path: "/location-safety"
  },
  {
    id: 6,
    name: "Health Monitoring",
    description: "Track vital signs and health metrics safely",
    icon: Heart,
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    participants: 10,
    duration: "Live",
    difficulty: "Easy",
    safetyLevel: "High",
    features: ["Vital signs", "Health alerts", "Medical records"],
    path: "/health-monitoring"
  }
];

const recentActivities = [
  {
    id: 1,
    name: "Morning Safety Check",
    time: "2 hours ago",
    status: "completed",
    participants: 8,
    duration: "15 min"
  },
  {
    id: 2,
    name: "Safety Workout Session",
    time: "4 hours ago",
    status: "completed",
    participants: 12,
    duration: "30 min"
  },
  {
    id: 3,
    name: "Emergency Drill Practice",
    time: "1 day ago",
    status: "completed",
    participants: 15,
    duration: "20 min"
  },
  {
    id: 4,
    name: "Safety Education Class",
    time: "2 days ago",
    status: "completed",
    participants: 20,
    duration: "45 min"
  }
];

const safetyAlerts = [
  {
    id: 1,
    type: "info",
    message: "All children are in safe zones",
    time: "5 min ago",
    icon: CheckCircle,
    color: "text-green-600"
  },
  {
    id: 2,
    type: "warning",
    message: "Screen time limit approaching for 3 children",
    time: "10 min ago",
    icon: Eye,
    color: "text-yellow-600"
  },
  {
    id: 3,
    type: "success",
    message: "Daily safety goals completed for all children",
    time: "15 min ago",
    icon: Star,
    color: "text-blue-600"
  }
];

const UserSafetyActivities = () => {
  const [isLive, setIsLive] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [liveStats, setLiveStats] = useState({
    totalUserren: 25,
    activeActivities: 8,
    safetyScore: 92,
    alerts: 2
  });

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        ...prev,
        safetyScore: Math.max(80, Math.min(100, prev.safetyScore + (Math.random() - 0.5) * 2)),
        alerts: Math.max(0, Math.min(5, prev.alerts + (Math.random() - 0.5) * 2))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getSafetyLevelColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-green-100 text-green-800';
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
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
                  <Shield className="h-4 w-4 mr-2" /> User Safety Activities
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Activity className="h-8 w-8 text-red-500" />
                  Live Safety Activities
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Comprehensive child safety monitoring and activities with real-time tracking, 
                  emergency preparedness, and wellness management.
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
                <CardTitle className="text-sm font-medium">Total Userren</CardTitle>
                <Users className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveStats.totalUserren}</div>
                <p className="text-xs text-muted-foreground">
                  Currently monitored
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Activities</CardTitle>
                <Activity className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveStats.activeActivities}</div>
                <p className="text-xs text-muted-foreground">
                  Running now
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
                <div className="text-2xl font-bold">{liveStats.safetyScore}</div>
                <div className="flex items-center gap-2 mt-1">
                  <Progress value={liveStats.safetyScore} className="w-16 h-2" />
                  <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{liveStats.alerts}</div>
                <p className="text-xs text-muted-foreground">
                  Require attention
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Safety Activities Grid */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-blue-500" />
                      Available Safety Activities
                    </CardTitle>
                    <CardDescription>
                      Choose from a variety of child safety activities and monitoring tools
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {safetyActivities.slice(0, 4).map((activity) => (
                        <div 
                          key={activity.id}
                          className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2 rounded-lg ${activity.bgColor}`}>
                              <activity.icon className={`h-5 w-5 ${activity.color}`} />
                            </div>
                            <div>
                              <h4 className="font-semibold">{activity.name}</h4>
                              <p className="text-sm text-gray-600">{activity.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <Badge className={getDifficultyColor(activity.difficulty)}>
                              {activity.difficulty}
                            </Badge>
                            <Badge className={getSafetyLevelColor(activity.safetyLevel)}>
                              {activity.safetyLevel}
                            </Badge>
                            <span className="text-gray-500">{activity.duration}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Activities */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-purple-500" />
                      Recent Activities
                    </CardTitle>
                    <CardDescription>
                      Latest completed safety activities and sessions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentActivities.map((activity) => (
                        <div key={activity.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <h4 className="font-semibold">{activity.name}</h4>
                            <p className="text-sm text-gray-600">{activity.time}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">{activity.participants} participants</div>
                            <div className="text-xs text-gray-600">{activity.duration}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Safety Alerts */}
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    Safety Alerts & Notifications
                  </CardTitle>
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
          </TabsContent>

          <TabsContent value="activities" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyActivities.map((activity) => (
                <motion.div key={activity.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${activity.bgColor}`}>
                          <activity.icon className={`h-6 w-6 ${activity.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{activity.name}</CardTitle>
                          <CardDescription>{activity.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span>Participants</span>
                          <span className="font-semibold">{activity.participants}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Duration</span>
                          <span className="font-semibold">{activity.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getDifficultyColor(activity.difficulty)}>
                            {activity.difficulty}
                          </Badge>
                          <Badge className={getSafetyLevelColor(activity.safetyLevel)}>
                            {activity.safetyLevel}
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm">Features:</h4>
                          <ul className="text-xs space-y-1">
                            {activity.features.map((feature, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <CheckCircle className="h-3 w-3 text-green-500" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" onClick={() => window.location.href = activity.path}>
                        <PlayCircle className="h-4 w-4 mr-2" />
                        Start Activity
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Live Monitoring Dashboard */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-green-500" />
                      Live Monitoring Dashboard
                    </CardTitle>
                    <CardDescription>
                      Real-time safety monitoring and status updates
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">25</div>
                          <div className="text-sm text-gray-600">Userren Safe</div>
                        </div>
                        <div className="text-center p-3 bg-blue-50 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600">8</div>
                          <div className="text-sm text-gray-600">Active Sessions</div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Safety Score</span>
                          <span className="font-semibold">{liveStats.safetyScore}/100</span>
                        </div>
                        <Progress value={liveStats.safetyScore} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>System Health</span>
                          <Badge className="bg-green-100 text-green-800">Optimal</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span>Network Status</span>
                          <Badge className="bg-green-100 text-green-800">Connected</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Safety Zones Status */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-purple-500" />
                      Safety Zones Status
                    </CardTitle>
                    <CardDescription>
                      Current location safety and zone monitoring
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-sm font-medium">Home Zone</span>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Safe</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-sm font-medium">School Zone</span>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Safe</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                            <span className="text-sm font-medium">Playground</span>
                          </div>
                          <Badge className="bg-yellow-100 text-yellow-800">Monitoring</Badge>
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

export default UserSafetyActivities;
