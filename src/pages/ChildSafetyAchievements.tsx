import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, User, Home, School, Activity, Heart, Clock, Users, 
  PlayCircle, BarChart3, AlertTriangle, CheckCircle, Star,
  Camera, Mic, Phone, MapPin, Wifi, Battery, Zap, Eye, Lock,
  Target, TrendingUp, Award, Calendar, BookOpen, Gamepad2,
  Trophy, Medal, Crown, Gem, Sparkles, Flame, Zap as ZapIcon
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
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

// Mock data for child safety achievements
const safetyAchievements = [
  {
    id: 1,
    title: "Safety Champion",
    description: "Complete 30 consecutive days of safety routines",
    icon: Crown,
    color: "text-yellow-500",
    bgColor: "bg-yellow-50",
    rarity: "legendary",
    points: 500,
    unlocked: true,
    date: "2024-01-15",
    category: "routine"
  },
  {
    id: 2,
    title: "Emergency Expert",
    description: "Master all emergency procedures and drills",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    rarity: "epic",
    points: 300,
    unlocked: true,
    date: "2024-01-10",
    category: "emergency"
  },
  {
    id: 3,
    title: "Active Explorer",
    description: "Complete 100 safe physical activities",
    icon: Activity,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    rarity: "rare",
    points: 250,
    unlocked: true,
    date: "2024-01-08",
    category: "fitness"
  },
  {
    id: 4,
    title: "Safety Scholar",
    description: "Complete all safety education modules",
    icon: BookOpen,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    rarity: "rare",
    points: 200,
    unlocked: true,
    date: "2024-01-05",
    category: "education"
  },
  {
    id: 5,
    title: "Digital Balance Master",
    description: "Maintain healthy screen time for 14 days",
    icon: Eye,
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    rarity: "common",
    points: 150,
    unlocked: true,
    date: "2024-01-03",
    category: "wellness"
  },
  {
    id: 6,
    title: "Social Safety Pro",
    description: "Practice safe social interactions for 7 days",
    icon: Users,
    color: "text-indigo-500",
    bgColor: "bg-indigo-50",
    rarity: "common",
    points: 100,
    unlocked: true,
    date: "2024-01-01",
    category: "social"
  },
  {
    id: 7,
    title: "Safety Streak Master",
    description: "Maintain safety streak for 60 days",
    icon: Flame,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    rarity: "epic",
    points: 400,
    unlocked: false,
    progress: 45,
    category: "routine"
  },
  {
    id: 8,
    title: "Emergency Response Hero",
    description: "Successfully complete 10 emergency drills",
    icon: Shield,
    color: "text-green-500",
    bgColor: "bg-green-50",
    rarity: "rare",
    points: 300,
    unlocked: false,
    progress: 7,
    category: "emergency"
  },
  {
    id: 9,
    title: "Fitness Safety Star",
    description: "Complete 200 safe physical activities",
    icon: Star,
    color: "text-yellow-500",
    bgColor: "bg-yellow-50",
    rarity: "rare",
    points: 350,
    unlocked: false,
    progress: 120,
    category: "fitness"
  },
  {
    id: 10,
    title: "Learning Legend",
    description: "Complete advanced safety education courses",
    icon: Gem,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    rarity: "legendary",
    points: 600,
    unlocked: false,
    progress: 30,
    category: "education"
  }
];

const recentUnlocks = [
  {
    id: 1,
    title: "Safety Champion",
    description: "Complete 30 consecutive days of safety routines",
    icon: Crown,
    color: "text-yellow-500",
    date: "2 days ago",
    points: 500
  },
  {
    id: 2,
    title: "Emergency Expert",
    description: "Master all emergency procedures and drills",
    icon: AlertTriangle,
    color: "text-red-500",
    date: "1 week ago",
    points: 300
  },
  {
    id: 3,
    title: "Active Explorer",
    description: "Complete 100 safe physical activities",
    icon: Activity,
    color: "text-blue-500",
    date: "2 weeks ago",
    points: 250
  }
];

const achievementStats = {
  totalAchievements: 10,
  unlockedAchievements: 6,
  totalPoints: 1500,
  currentLevel: 8,
  nextLevelPoints: 2000,
  levelProgress: 75
};

const ChildSafetyAchievements = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLive, setIsLive] = useState(true);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'epic': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'rare': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'common': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'legendary': return Crown;
      case 'epic': return Gem;
      case 'rare': return Star;
      case 'common': return Medal;
      default: return Medal;
    }
  };

  const filteredAchievements = safetyAchievements.filter(achievement => {
    if (selectedCategory === "all") return true;
    return achievement.category === selectedCategory;
  });

  const unlockedAchievements = filteredAchievements.filter(a => a.unlocked);
  const lockedAchievements = filteredAchievements.filter(a => !a.unlocked);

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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Achievements
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Trophy className="h-8 w-8 text-red-500" />
                  Safety Achievements
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Celebrate your child's safety milestones and unlock rewards for maintaining 
                  safe habits and completing safety challenges.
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
                <CardTitle className="text-sm font-medium">Total Achievements</CardTitle>
                <Trophy className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{achievementStats.totalAchievements}</div>
                <p className="text-xs text-muted-foreground">
                  Available to unlock
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Unlocked</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{achievementStats.unlockedAchievements}</div>
                <p className="text-xs text-muted-foreground">
                  Achievements earned
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Points</CardTitle>
                <Star className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{achievementStats.totalPoints}</div>
                <p className="text-xs text-muted-foreground">
                  Safety points earned
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Current Level</CardTitle>
                <Crown className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Level {achievementStats.currentLevel}</div>
                <div className="flex items-center gap-2 mt-1">
                  <Progress value={achievementStats.levelProgress} className="w-16 h-2" />
                  <span className="text-xs text-gray-600">{achievementStats.levelProgress}%</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Achievements</TabsTrigger>
            <TabsTrigger value="unlocked">Unlocked</TabsTrigger>
            <TabsTrigger value="locked">Locked</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
              >
                All
              </Button>
              <Button
                variant={selectedCategory === "routine" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("routine")}
              >
                Routine
              </Button>
              <Button
                variant={selectedCategory === "emergency" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("emergency")}
              >
                Emergency
              </Button>
              <Button
                variant={selectedCategory === "fitness" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("fitness")}
              >
                Fitness
              </Button>
              <Button
                variant={selectedCategory === "education" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("education")}
              >
                Education
              </Button>
              <Button
                variant={selectedCategory === "wellness" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("wellness")}
              >
                Wellness
              </Button>
              <Button
                variant={selectedCategory === "social" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("social")}
              >
                Social
              </Button>
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {filteredAchievements.map((achievement) => (
                <motion.div key={achievement.id} variants={itemVariants}>
                  <Card className={`hover:shadow-lg transition-shadow ${achievement.unlocked ? '' : 'opacity-75'}`}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${achievement.bgColor}`}>
                          <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <CardDescription>{achievement.description}</CardDescription>
                        </div>
                        <Badge className={getRarityColor(achievement.rarity)}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Points:</span>
                          <Badge className="bg-yellow-100 text-yellow-800">
                            +{achievement.points} pts
                          </Badge>
                        </div>
                        
                        {achievement.unlocked ? (
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Unlocked:</span>
                            <span className="text-sm font-semibold text-green-600">
                              {new Date(achievement.date).toLocaleDateString()}
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Progress:</span>
                              <span className="font-semibold">{achievement.progress}%</span>
                            </div>
                            <Progress value={achievement.progress} className="h-2" />
                          </div>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full" 
                        variant={achievement.unlocked ? "outline" : "default"}
                        disabled={achievement.unlocked}
                      >
                        {achievement.unlocked ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Unlocked
                          </>
                        ) : (
                          <>
                            <Target className="h-4 w-4 mr-2" />
                            Work Towards
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="unlocked" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {unlockedAchievements.map((achievement) => (
                <motion.div key={achievement.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow border-green-200">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${achievement.bgColor}`}>
                          <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <CardDescription>{achievement.description}</CardDescription>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          Unlocked
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Points:</span>
                          <Badge className="bg-yellow-100 text-yellow-800">
                            +{achievement.points} pts
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Unlocked:</span>
                          <span className="text-sm font-semibold text-green-600">
                            {new Date(achievement.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <Award className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="locked" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {lockedAchievements.map((achievement) => (
                <motion.div key={achievement.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow opacity-75">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${achievement.bgColor} opacity-50`}>
                          <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <CardDescription>{achievement.description}</CardDescription>
                        </div>
                        <Badge className="bg-gray-100 text-gray-800">
                          Locked
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Points:</span>
                          <Badge className="bg-yellow-100 text-yellow-800">
                            +{achievement.points} pts
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span>Progress:</span>
                            <span className="font-semibold">{achievement.progress}%</span>
                          </div>
                          <Progress value={achievement.progress} className="h-2" />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="default">
                        <Target className="h-4 w-4 mr-2" />
                        Work Towards
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="recent" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {recentUnlocks.map((achievement) => (
                <motion.div key={achievement.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow border-green-200">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${achievement.color.replace('text-', 'bg-').replace('-500', '-50')}`}>
                          <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{achievement.title}</CardTitle>
                          <CardDescription>{achievement.description}</CardDescription>
                        </div>
                        <Badge className="bg-green-100 text-green-800">
                          New!
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Points:</span>
                          <Badge className="bg-yellow-100 text-yellow-800">
                            +{achievement.points} pts
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Unlocked:</span>
                          <span className="text-sm font-semibold text-green-600">
                            {achievement.date}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <Award className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </CardFooter>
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

export default ChildSafetyAchievements;
