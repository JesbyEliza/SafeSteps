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
  RefreshCw, Filter, Search, Calendar as CalendarIcon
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

// Mock data for child safety AI summary
const dailySummary = {
  date: "2024-01-15",
  totalActivities: 12,
  safetyScore: 94,
  alerts: 3,
  emergencies: 0,
  learningProgress: 85,
  keyInsights: [
    "Child showed excellent safety awareness during playground activities",
    "Successfully completed fire safety lesson with 100% accuracy",
    "Minor incident with stranger interaction handled appropriately",
    "Increased confidence in emergency procedures"
  ],
  recommendations: [
    "Continue practicing emergency contact numbers",
    "Review water safety rules before swimming activities",
    "Practice stranger danger scenarios with role-playing",
    "Maintain current safety routines and habits"
  ]
};

const weeklyReport = {
  week: "Week 3, January 2024",
  safetyTrend: "improving",
  totalSessions: 45,
  averageScore: 91,
  topAchievements: [
    "Completed all emergency preparedness modules",
    "Maintained 7-day safety streak",
    "Helped another child with safety question",
    "Demonstrated leadership in safety drill"
  ],
  areasForImprovement: [
    "Internet safety awareness",
    "Cycling safety protocols",
    "Emergency contact memorization"
  ],
  parentNotes: [
    "Child is becoming more independent in safety decisions",
    "Excellent progress in fire safety knowledge",
    "Needs more practice with emergency numbers",
    "Very proud of safety leadership skills"
  ]
};

const monthlyAnalytics = {
  month: "January 2024",
  overallProgress: 87,
  safetyCompliance: 94,
  learningEngagement: 89,
  emergencyPreparedness: 92,
  socialSafety: 85,
  physicalSafety: 96,
  digitalSafety: 78,
  achievements: 15,
  challenges: 3,
  improvements: 8
};

const safetyInsights = [
  {
    id: 1,
    type: "positive",
    title: "Safety Leadership",
    description: "Child demonstrated leadership by helping younger children with safety rules",
    impact: "high",
    date: "2 days ago",
    icon: Crown,
    color: "text-yellow-500"
  },
  {
    id: 2,
    type: "improvement",
    title: "Emergency Response",
    description: "Improved response time in emergency drill scenarios",
    impact: "medium",
    date: "1 week ago",
    icon: TrendingUp,
    color: "text-green-500"
  },
  {
    id: 3,
    type: "achievement",
    title: "Safety Streak",
    description: "Maintained 14-day safety compliance streak",
    impact: "high",
    date: "3 days ago",
    icon: Flame,
    color: "text-orange-500"
  },
  {
    id: 4,
    type: "learning",
    title: "Fire Safety Mastery",
    description: "Completed advanced fire safety course with perfect score",
    impact: "high",
    date: "1 week ago",
    icon: BookOpen,
    color: "text-blue-500"
  }
];

const ChildSafetyAISummary = () => {
  const [activeTab, setActiveTab] = useState("daily");
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("today");

  const generateSummary = () => {
    setIsGenerating(true);
    // Simulate AI processing
    setTimeout(() => {
      setIsGenerating(false);
    }, 2000);
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const getImpactBgColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-green-100';
      case 'medium': return 'bg-yellow-100';
      case 'low': return 'bg-blue-100';
      default: return 'bg-gray-100';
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety AI Summary
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <FileText className="h-8 w-8 text-red-500" />
                  AI Safety Summary
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Comprehensive AI-generated summaries and insights about your child's safety progress, 
                  achievements, and areas for improvement.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">AI Status</span>
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      ACTIVE
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={generateSummary}
                    disabled={isGenerating}
                    variant="default"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Generate Summary
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Period Selector */}
        <div className="flex items-center gap-4 mb-8">
          <Label htmlFor="period">Time Period:</Label>
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="daily">Daily Summary</TabsTrigger>
            <TabsTrigger value="weekly">Weekly Report</TabsTrigger>
            <TabsTrigger value="monthly">Monthly Analytics</TabsTrigger>
            <TabsTrigger value="insights">AI Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Daily Overview */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarIcon className="h-5 w-5 text-blue-500" />
                      Daily Overview - {dailySummary.date}
                    </CardTitle>
                    <CardDescription>
                      Today's safety activities and performance
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">{dailySummary.totalActivities}</div>
                          <p className="text-sm text-gray-600">Activities</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">{dailySummary.safetyScore}%</div>
                          <p className="text-sm text-gray-600">Safety Score</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-orange-600">{dailySummary.alerts}</div>
                          <p className="text-sm text-gray-600">Alerts</p>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-red-600">{dailySummary.emergencies}</div>
                          <p className="text-sm text-gray-600">Emergencies</p>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Learning Progress</span>
                          <span className="font-semibold">{dailySummary.learningProgress}%</span>
                        </div>
                        <Progress value={dailySummary.learningProgress} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Key Insights */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      Key Insights
                    </CardTitle>
                    <CardDescription>
                      AI-generated insights from today's activities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {dailySummary.keyInsights.map((insight, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-green-800">{insight}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Recommendations */}
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-purple-500" />
                    AI Recommendations
                  </CardTitle>
                  <CardDescription>
                    Personalized suggestions for continued safety improvement
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dailySummary.recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <Target className="h-4 w-4 text-purple-500" />
                        </div>
                        <p className="text-sm text-gray-700">{recommendation}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="weekly" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Weekly Overview */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Weekly Report - {weeklyReport.week}
                    </CardTitle>
                    <CardDescription>
                      Comprehensive weekly safety analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">{weeklyReport.averageScore}%</div>
                        <p className="text-sm text-gray-600">Average Safety Score</p>
                        <Progress value={weeklyReport.averageScore} className="h-2 mt-2" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Sessions:</span>
                          <span className="font-semibold ml-1">{weeklyReport.totalSessions}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Trend:</span>
                          <Badge className="bg-green-100 text-green-800 ml-1">
                            {weeklyReport.safetyTrend}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Achievements */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-500" />
                      Top Achievements
                    </CardTitle>
                    <CardDescription>
                      This week's safety accomplishments
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {weeklyReport.topAchievements.map((achievement, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                          <Award className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-yellow-800">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Areas for Improvement */}
            <motion.div variants={itemVariants}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-orange-500" />
                    Areas for Improvement
                  </CardTitle>
                  <CardDescription>
                    Focus areas for next week's safety development
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {weeklyReport.areasForImprovement.map((area, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                        <div className="p-2 bg-orange-100 rounded-lg">
                          <Target className="h-4 w-4 text-orange-500" />
                        </div>
                        <p className="text-sm text-gray-700">{area}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="monthly" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Monthly Overview */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Monthly Analytics - {monthlyAnalytics.month}
                    </CardTitle>
                    <CardDescription>
                      Comprehensive monthly safety performance
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600">{monthlyAnalytics.overallProgress}%</div>
                        <p className="text-sm text-gray-600">Overall Progress</p>
                        <Progress value={monthlyAnalytics.overallProgress} className="h-2 mt-2" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Achievements:</span>
                          <span className="font-semibold ml-1">{monthlyAnalytics.achievements}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Challenges:</span>
                          <span className="font-semibold ml-1">{monthlyAnalytics.challenges}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Improvements:</span>
                          <span className="font-semibold ml-1">{monthlyAnalytics.improvements}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Safety Score:</span>
                          <span className="font-semibold ml-1">{monthlyAnalytics.safetyCompliance}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Safety Categories */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-500" />
                      Safety Categories
                    </CardTitle>
                    <CardDescription>
                      Performance across different safety areas
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Physical Safety</span>
                        <div className="flex items-center gap-2">
                          <Progress value={monthlyAnalytics.physicalSafety} className="w-20 h-2" />
                          <span className="text-sm font-semibold">{monthlyAnalytics.physicalSafety}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Emergency Preparedness</span>
                        <div className="flex items-center gap-2">
                          <Progress value={monthlyAnalytics.emergencyPreparedness} className="w-20 h-2" />
                          <span className="text-sm font-semibold">{monthlyAnalytics.emergencyPreparedness}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Learning Engagement</span>
                        <div className="flex items-center gap-2">
                          <Progress value={monthlyAnalytics.learningEngagement} className="w-20 h-2" />
                          <span className="text-sm font-semibold">{monthlyAnalytics.learningEngagement}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Social Safety</span>
                        <div className="flex items-center gap-2">
                          <Progress value={monthlyAnalytics.socialSafety} className="w-20 h-2" />
                          <span className="text-sm font-semibold">{monthlyAnalytics.socialSafety}%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Digital Safety</span>
                        <div className="flex items-center gap-2">
                          <Progress value={monthlyAnalytics.digitalSafety} className="w-20 h-2" />
                          <span className="text-sm font-semibold">{monthlyAnalytics.digitalSafety}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyInsights.map((insight) => (
                <motion.div key={insight.id} variants={itemVariants}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${insight.color.replace('text-', 'bg-').replace('-500', '-50')}`}>
                          <insight.icon className={`h-6 w-6 ${insight.color}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-lg">{insight.title}</h3>
                            <Badge className={`${getImpactBgColor(insight.impact)} ${getImpactColor(insight.impact)} border-0`}>
                              {insight.impact} impact
                            </Badge>
                            <span className="text-sm text-gray-500">{insight.date}</span>
                          </div>
                          <p className="text-gray-700 mb-3">{insight.description}</p>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-blue-100 text-blue-800">
                              {insight.type}
                            </Badge>
                            <span className="text-xs text-gray-500">AI Generated Insight</span>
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

export default ChildSafetyAISummary;
