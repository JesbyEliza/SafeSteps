import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, User, Home, School, Activity, Heart, Clock, Users, 
  PlayCircle, BarChart3, AlertTriangle, CheckCircle, Star,
  Camera, Mic, Phone, MapPin, Wifi, Battery, Zap, Eye, Lock,
  Target, TrendingUp, Award, Calendar, BookOpen, Gamepad2,
  Trophy, Medal, Crown, Gem, Sparkles, Flame, Zap as ZapIcon,
  Plus, Edit, Trash2, Bell, BellOff, Timer, Sunrise, Sunset,
  Dumbbell, Running, Bike, Swimming, Hiking, Yoga, Pilates,
  LineChart, BarChart, PieChart, TrendingDown, RefreshCw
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

// Mock data for child safety analytics
const safetyMetrics = {
  overallScore: 92,
  safetyCompliance: 95,
  activityCompletion: 87,
  emergencyPreparedness: 90,
  physicalSafety: 94,
  digitalSafety: 88,
  socialSafety: 91,
  learningProgress: 89
};

const weeklyData = [
  { day: 'Mon', safety: 85, activity: 90, learning: 70, social: 80, emergency: 95 },
  { day: 'Tue', safety: 92, activity: 85, learning: 85, social: 75, emergency: 90 },
  { day: 'Wed', safety: 88, activity: 95, learning: 80, social: 90, emergency: 88 },
  { day: 'Thu', safety: 90, activity: 88, learning: 75, social: 85, emergency: 92 },
  { day: 'Fri', safety: 95, activity: 92, learning: 90, social: 95, emergency: 94 },
  { day: 'Sat', safety: 80, activity: 85, learning: 60, social: 70, emergency: 85 },
  { day: 'Sun', safety: 85, activity: 80, learning: 70, social: 80, emergency: 88 }
];

const monthlyData = [
  { month: 'Jan', safety: 88, activities: 45, achievements: 12, incidents: 0 },
  { month: 'Feb', safety: 90, activities: 52, achievements: 15, incidents: 1 },
  { month: 'Mar', safety: 92, activities: 48, achievements: 18, incidents: 0 },
  { month: 'Apr', safety: 89, activities: 55, achievements: 14, incidents: 0 },
  { month: 'May', safety: 94, activities: 60, achievements: 20, incidents: 0 },
  { month: 'Jun', safety: 91, activities: 58, achievements: 16, incidents: 1 }
];

const categoryBreakdown = [
  { category: 'Routine Safety', score: 95, activities: 25, color: 'text-green-500', bgColor: 'bg-green-50' },
  { category: 'Emergency Preparedness', score: 90, activities: 12, color: 'text-red-500', bgColor: 'bg-red-50' },
  { category: 'Physical Activity', score: 87, activities: 30, color: 'text-blue-500', bgColor: 'bg-blue-50' },
  { category: 'Learning & Education', score: 89, activities: 18, color: 'text-purple-500', bgColor: 'bg-purple-50' },
  { category: 'Digital Safety', score: 88, activities: 15, color: 'text-pink-500', bgColor: 'bg-pink-50' },
  { category: 'Social Safety', score: 91, activities: 22, color: 'text-indigo-500', bgColor: 'bg-indigo-50' }
];

const topAchievements = [
  { name: 'Safety Champion', points: 500, date: '2024-01-15', category: 'routine' },
  { name: 'Emergency Expert', points: 300, date: '2024-01-10', category: 'emergency' },
  { name: 'Active Explorer', points: 250, date: '2024-01-08', category: 'fitness' },
  { name: 'Safety Scholar', points: 200, date: '2024-01-05', category: 'education' },
  { name: 'Digital Balance Master', points: 150, date: '2024-01-03', category: 'wellness' }
];

const safetyInsights = [
  {
    id: 1,
    type: 'positive',
    title: 'Excellent Safety Compliance',
    description: 'Your child has maintained 95% safety compliance over the past week',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-50'
  },
  {
    id: 2,
    type: 'improvement',
    title: 'Emergency Preparedness',
    description: 'Consider practicing emergency drills more frequently',
    icon: AlertTriangle,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50'
  },
  {
    id: 3,
    type: 'achievement',
    title: 'New Achievement Unlocked',
    description: 'Safety Champion badge earned for consistent safety practices',
    icon: Award,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  }
];

const ChildSafetyAnalytics = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [timeRange, setTimeRange] = useState("week");
  const [isLive, setIsLive] = useState(true);
  const [metrics, setMetrics] = useState(safetyMetrics);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        overallScore: Math.max(80, Math.min(100, prev.overallScore + (Math.random() - 0.5) * 2)),
        safetyCompliance: Math.max(85, Math.min(100, prev.safetyCompliance + (Math.random() - 0.5) * 1)),
        activityCompletion: Math.max(80, Math.min(100, prev.activityCompletion + (Math.random() - 0.5) * 3))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    if (score >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 80) return 'bg-yellow-100';
    if (score >= 70) return 'bg-orange-100';
    return 'bg-red-100';
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive': return CheckCircle;
      case 'improvement': return AlertTriangle;
      case 'achievement': return Award;
      default: return Star;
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Analytics
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <LineChart className="h-8 w-8 text-red-500" />
                  Safety Analytics
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Comprehensive analytics and insights for your child's safety progress, 
                  with detailed metrics, trends, and recommendations.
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

        {/* Time Range Selector */}
        <div className="flex items-center gap-4 mb-8">
          <Label htmlFor="timeRange">Time Range:</Label>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Key Metrics Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Overall Safety Score</CardTitle>
                <Shield className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${getScoreColor(metrics.overallScore)}`}>
                  {metrics.overallScore}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Progress value={metrics.overallScore} className="w-16 h-2" />
                  <Badge className={`${getScoreBgColor(metrics.overallScore)} ${getScoreColor(metrics.overallScore)} border-0`}>
                    Excellent
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Safety Compliance</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${getScoreColor(metrics.safetyCompliance)}`}>
                  {metrics.safetyCompliance}%
                </div>
                <p className="text-xs text-muted-foreground">
                  Rules followed
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Activity Completion</CardTitle>
                <Activity className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${getScoreColor(metrics.activityCompletion)}`}>
                  {metrics.activityCompletion}%
                </div>
                <p className="text-xs text-muted-foreground">
                  Activities completed
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Emergency Preparedness</CardTitle>
                <AlertTriangle className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${getScoreColor(metrics.emergencyPreparedness)}`}>
                  {metrics.emergencyPreparedness}%
                </div>
                <p className="text-xs text-muted-foreground">
                  Emergency readiness
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Safety Score Trend */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Safety Score Trend
                    </CardTitle>
                    <CardDescription>
                      Daily safety scores over the past week
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-7 gap-2">
                        {weeklyData.map((day, index) => (
                          <div key={index} className="text-center">
                            <div className="text-xs font-medium text-gray-600 mb-2">{day.day}</div>
                            <div className="h-16 bg-gray-100 rounded flex items-end">
                              <div 
                                className="w-full bg-green-500 rounded-t" 
                                style={{ height: `${day.safety}%` }}
                              ></div>
                            </div>
                            <div className="text-xs text-gray-500 mt-1">{day.safety}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Category Performance */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Category Performance
                    </CardTitle>
                    <CardDescription>
                      Safety scores by category
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {categoryBreakdown.slice(0, 4).map((category, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{category.category}</span>
                            <span className={`text-sm font-semibold ${getScoreColor(category.score)}`}>
                              {category.score}%
                            </span>
                          </div>
                          <Progress value={category.score} className="h-2" />
                          <div className="text-xs text-gray-500">
                            {category.activities} activities
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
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
                    Latest safety achievements and milestones
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {topAchievements.map((achievement, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-yellow-50 rounded-lg">
                            <Award className="h-5 w-5 text-yellow-500" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">{achievement.name}</h4>
                            <p className="text-sm text-gray-600">{achievement.points} points</p>
                            <p className="text-xs text-gray-500">{achievement.date}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Weekly Trends */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <LineChart className="h-5 w-5 text-purple-500" />
                      Weekly Trends
                    </CardTitle>
                    <CardDescription>
                      Safety metrics over the past week
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-7 gap-2">
                        {weeklyData.map((day, index) => (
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

              {/* Monthly Progress */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart className="h-5 w-5 text-orange-500" />
                      Monthly Progress
                    </CardTitle>
                    <CardDescription>
                      Safety progress over the past 6 months
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-6 gap-2">
                        {monthlyData.map((month, index) => (
                          <div key={index} className="text-center">
                            <div className="text-xs font-medium text-gray-600 mb-2">{month.month}</div>
                            <div className="h-16 bg-gray-100 rounded flex items-end">
                              <div 
                                className="w-full bg-blue-500 rounded-t" 
                                style={{ height: `${month.safety}%` }}
                              ></div>
                            </div>
                            <div className="text-xs text-gray-500 mt-1">{month.safety}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="breakdown" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {categoryBreakdown.map((category, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <div className={`p-2 rounded-lg ${category.bgColor}`}>
                          <Shield className={`h-5 w-5 ${category.color}`} />
                        </div>
                        {category.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className={`text-3xl font-bold ${getScoreColor(category.score)}`}>
                            {category.score}%
                          </div>
                          <p className="text-sm text-gray-600">Safety Score</p>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Score</span>
                            <span className="font-semibold">{category.score}%</span>
                          </div>
                          <Progress value={category.score} className="h-2" />
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-semibold">{category.activities}</div>
                          <p className="text-xs text-gray-600">Activities</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <motion.div 
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyInsights.map((insight, index) => (
                <motion.div key={insight.id} variants={itemVariants}>
                  <Alert className={`${insight.bgColor} border-0`}>
                    <insight.icon className={`h-4 w-4 ${insight.color}`} />
                    <AlertDescription>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold">{insight.title}</h4>
                          <p className="text-sm">{insight.description}</p>
                        </div>
                        <Badge className={`${insight.bgColor} ${insight.color} border-0`}>
                          {insight.type}
                        </Badge>
                      </div>
                    </AlertDescription>
                  </Alert>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ChildSafetyAnalytics;
