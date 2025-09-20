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
  FileText as FileTextIcon, CheckSquare, AlertCircle, Info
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
import { Checkbox } from "@/components/ui/checkbox";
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

// Mock data for safety rules
const safetyRules = {
  home: [
    {
      id: 1,
      title: "Never open the door to strangers",
      description: "Always ask an adult before opening the door to anyone you don't know",
      category: "Stranger Safety",
      priority: "high",
      ageGroup: "all",
      isCompleted: false,
      icon: Lock,
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      id: 2,
      title: "Don't touch hot surfaces",
      description: "Never touch the stove, oven, or other hot appliances",
      category: "Home Safety",
      priority: "high",
      ageGroup: "all",
      isCompleted: false,
      icon: AlertTriangle,
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      id: 3,
      title: "Keep small objects away from mouth",
      description: "Don't put small toys, coins, or other objects in your mouth",
      category: "Choking Prevention",
      priority: "high",
      ageGroup: "toddler",
      isCompleted: false,
      icon: AlertCircle,
      color: "text-yellow-500",
      bgColor: "bg-yellow-50"
    },
    {
      id: 4,
      title: "Always wear a helmet when riding",
      description: "Wear a helmet when riding bikes, scooters, or skateboards",
      category: "Outdoor Safety",
      priority: "medium",
      ageGroup: "child",
      isCompleted: false,
      icon: Shield,
      color: "text-blue-500",
      bgColor: "bg-blue-50"
    }
  ],
  school: [
    {
      id: 5,
      title: "Stay with your group",
      description: "Never wander off alone at school or on field trips",
      category: "School Safety",
      priority: "high",
      ageGroup: "all",
      isCompleted: false,
      icon: Users,
      color: "text-green-500",
      bgColor: "bg-green-50"
    },
    {
      id: 6,
      title: "Tell a teacher if someone is mean",
      description: "Always tell a teacher or trusted adult if someone is bullying you",
      category: "Bullying Prevention",
      priority: "high",
      ageGroup: "all",
      isCompleted: false,
      icon: MessageCircle,
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      id: 7,
      title: "Wash hands before eating",
      description: "Always wash your hands with soap before eating or touching food",
      category: "Health & Hygiene",
      priority: "medium",
      ageGroup: "all",
      isCompleted: false,
      icon: Heart,
      color: "text-pink-500",
      bgColor: "bg-pink-50"
    }
  ],
  online: [
    {
      id: 8,
      title: "Never share personal information",
      description: "Don't share your name, address, phone number, or school online",
      category: "Online Safety",
      priority: "high",
      ageGroup: "child",
      isCompleted: false,
      icon: Eye,
      color: "text-cyan-500",
      bgColor: "bg-cyan-50"
    },
    {
      id: 9,
      title: "Don't talk to strangers online",
      description: "Never chat with people you don't know in real life",
      category: "Online Safety",
      priority: "high",
      ageGroup: "child",
      isCompleted: false,
      icon: User,
      color: "text-indigo-500",
      bgColor: "bg-indigo-50"
    },
    {
      id: 10,
      title: "Ask permission before downloading",
      description: "Always ask parents before downloading apps or games",
      category: "Online Safety",
      priority: "medium",
      ageGroup: "child",
      isCompleted: false,
      icon: Download,
      color: "text-teal-500",
      bgColor: "bg-teal-50"
    }
  ]
};

const safetyCategories = [
  { id: "home", name: "Home Safety", icon: Home, color: "text-blue-500", count: 4 },
  { id: "school", name: "School Safety", icon: School, color: "text-green-500", count: 3 },
  { id: "online", name: "Online Safety", icon: Monitor, color: "text-purple-500", count: 3 },
  { id: "outdoor", name: "Outdoor Safety", icon: TreePine, color: "text-orange-500", count: 0 },
  { id: "emergency", name: "Emergency Preparedness", icon: AlertTriangle, color: "text-red-500", count: 0 }
];

const ageGroups = [
  { id: "toddler", name: "Toddler (2-4)", color: "text-pink-500" },
  { id: "child", name: "Child (5-12)", color: "text-blue-500" },
  { id: "teen", name: "Teen (13-17)", color: "text-purple-500" },
  { id: "all", name: "All Ages", color: "text-green-500" }
];

const ChildSafetyRules = () => {
  const [activeTab, setActiveTab] = useState("rules");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedAgeGroup, setSelectedAgeGroup] = useState("all");
  const [rules, setRules] = useState(safetyRules);
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const total = Object.values(rules).flat().length;
    const completed = Object.values(rules).flat().filter(rule => rule.isCompleted).length;
    setCompletedCount(completed);
  }, [rules]);

  const toggleRuleCompletion = (category: string, ruleId: number) => {
    setRules(prev => ({
      ...prev,
      [category]: prev[category].map(rule => 
        rule.id === ruleId ? { ...rule, isCompleted: !rule.isCompleted } : rule
      )
    }));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getAgeGroupColor = (ageGroup: string) => {
    const group = ageGroups.find(g => g.id === ageGroup);
    return group ? group.color : 'text-gray-500';
  };

  const filteredRules = selectedCategory === "all" 
    ? Object.values(rules).flat()
    : rules[selectedCategory as keyof typeof rules] || [];

  const ageFilteredRules = selectedAgeGroup === "all"
    ? filteredRules
    : filteredRules.filter(rule => rule.ageGroup === selectedAgeGroup || rule.ageGroup === "all");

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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Rules & Guidelines
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <FileTextIcon className="h-8 w-8 text-red-500" />
                  Safety Rules
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Essential safety rules and guidelines to keep your child safe at home, 
                  school, and online. Track progress and ensure all safety measures are understood.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">{completedCount}</div>
                  <p className="text-sm text-muted-foreground">rules completed</p>
                </div>
                
                <div className="w-32">
                  <Progress value={(completedCount / Object.values(rules).flat().length) * 100} className="h-2" />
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
                <CardTitle className="text-sm font-medium">Total Rules</CardTitle>
                <FileTextIcon className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{Object.values(rules).flat().length}</div>
                <p className="text-xs text-muted-foreground">
                  safety guidelines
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
                <div className="text-2xl font-bold">{completedCount}</div>
                <p className="text-xs text-muted-foreground">
                  rules understood
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">High Priority</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Object.values(rules).flat().filter(rule => rule.priority === 'high').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  critical rules
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Progress</CardTitle>
                <Target className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.round((completedCount / Object.values(rules).flat().length) * 100)}%
                </div>
                <p className="text-xs text-muted-foreground">
                  completion rate
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Label className="text-sm font-medium mb-2 block">Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {safetyCategories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name} ({category.count})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1">
                  <Label className="text-sm font-medium mb-2 block">Age Group</Label>
                  <Select value={selectedAgeGroup} onValueChange={setSelectedAgeGroup}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select age group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Ages</SelectItem>
                      {ageGroups.map((group) => (
                        <SelectItem key={group.id} value={group.id}>
                          {group.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="rules">Safety Rules</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
          </TabsList>

          <TabsContent value="rules" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {ageFilteredRules.map((rule) => (
                <motion.div key={rule.id} variants={itemVariants}>
                  <Card className={`hover:shadow-lg transition-shadow ${rule.isCompleted ? 'border-green-200 bg-green-50' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <Checkbox
                            checked={rule.isCompleted}
                            onCheckedChange={() => toggleRuleCompletion(
                              Object.keys(rules).find(key => 
                                rules[key as keyof typeof rules].some(r => r.id === rule.id)
                              ) || 'home', 
                              rule.id
                            )}
                            className="mt-1"
                          />
                        </div>
                        
                        <div className={`p-3 rounded-lg ${rule.bgColor} flex-shrink-0`}>
                          <rule.icon className={`h-6 w-6 ${rule.color}`} />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className={`font-semibold text-lg ${rule.isCompleted ? 'line-through text-gray-500' : ''}`}>
                              {rule.title}
                            </h3>
                            <div className="flex gap-2">
                              <Badge className={getPriorityColor(rule.priority)}>
                                {rule.priority}
                              </Badge>
                              <Badge className={`${getAgeGroupColor(rule.ageGroup)} bg-gray-100`}>
                                {ageGroups.find(g => g.id === rule.ageGroup)?.name || rule.ageGroup}
                              </Badge>
                            </div>
                          </div>
                          
                          <p className="text-gray-700 mb-3">{rule.description}</p>
                          
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Shield className="h-4 w-4" />
                              {rule.category}
                            </span>
                            {rule.isCompleted && (
                              <span className="flex items-center gap-1 text-green-600">
                                <CheckCircle className="h-4 w-4" />
                                Completed
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyCategories.map((category) => (
                <motion.div key={category.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`p-3 rounded-lg ${category.color.replace('text-', 'bg-').replace('-500', '-50')}`}>
                          <category.icon className={`h-6 w-6 ${category.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{category.name}</h3>
                          <p className="text-sm text-gray-600">{category.count} rules</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>
                            {Object.values(rules).flat().filter(rule => 
                              rule.category === category.name.split(' ')[0]
                            ).filter(rule => rule.isCompleted).length} / {category.count}
                          </span>
                        </div>
                        <Progress 
                          value={
                            category.count > 0 ? 
                            (Object.values(rules).flat().filter(rule => 
                              rule.category === category.name.split(' ')[0]
                            ).filter(rule => rule.isCompleted).length / category.count) * 100 : 0
                          } 
                          className="h-2" 
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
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
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Overall Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-green-600 mb-2">
                          {Math.round((completedCount / Object.values(rules).flat().length) * 100)}%
                        </div>
                        <p className="text-sm text-gray-600">
                          {completedCount} of {Object.values(rules).flat().length} rules completed
                        </p>
                      </div>
                      
                      <Progress value={(completedCount / Object.values(rules).flat().length) * 100} className="h-3" />
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-semibold text-green-600">{completedCount}</div>
                          <div className="text-gray-600">Completed</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-gray-600">
                            {Object.values(rules).flat().length - completedCount}
                          </div>
                          <div className="text-gray-600">Remaining</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5 text-yellow-500" />
                      Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <div className="font-semibold text-sm">Safety Starter</div>
                          <div className="text-xs text-gray-600">Complete your first safety rule</div>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          {completedCount > 0 ? 'Earned' : 'In Progress'}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <Target className="h-5 w-5 text-blue-600" />
                        <div>
                          <div className="font-semibold text-sm">Safety Expert</div>
                          <div className="text-xs text-gray-600">Complete 50% of all rules</div>
                        </div>
                        <Badge className="bg-blue-100 text-blue-800">
                          {completedCount >= Object.values(rules).flat().length * 0.5 ? 'Earned' : 'In Progress'}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <Crown className="h-5 w-5 text-purple-600" />
                        <div>
                          <div className="font-semibold text-sm">Safety Master</div>
                          <div className="text-xs text-gray-600">Complete all safety rules</div>
                        </div>
                        <Badge className="bg-purple-100 text-purple-800">
                          {completedCount === Object.values(rules).flat().length ? 'Earned' : 'In Progress'}
                        </Badge>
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

export default ChildSafetyRules;
