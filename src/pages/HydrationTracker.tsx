import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Droplets, 
  Plus, 
  Minus, 
  Target, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Calendar, 
  Clock, 
  Zap, 
  Award, 
  BarChart3,
  Activity,
  Sun,
  Moon,
  Coffee,
  Wine,
  Apple,
  Download,
  Share2,
  RotateCcw,
  Shield,
  MapPin,
  Home,
  School,
  Play,
  BookOpen
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const HydrationTracker = () => {
  const [dailyIntake, setDailyIntake] = useState(1200); // ml
  const [goal, setGoal] = useState(2000); // ml
  const [selectedTimeframe, setSelectedTimeframe] = useState('today');

  // Calculate progress percentage
  const progressPercentage = Math.min((dailyIntake / goal) * 100, 100);
  const remaining = Math.max(goal - dailyIntake, 0);

  // Sample hydration data
  const hourlyData = [
    { hour: '06:00', intake: 200, goal: 200 },
    { hour: '08:00', intake: 400, goal: 400 },
    { hour: '10:00', intake: 600, goal: 600 },
    { hour: '12:00', intake: 800, goal: 800 },
    { hour: '14:00', intake: 1000, goal: 1000 },
    { hour: '16:00', intake: 1200, goal: 1200 },
    { hour: '18:00', intake: 1400, goal: 1400 },
    { hour: '20:00', intake: 1600, goal: 1600 },
    { hour: '22:00', intake: 1800, goal: 1800 }
  ];

  const weeklyData = [
    { day: 'Mon', intake: 2100, goal: 2000, percentage: 105 },
    { day: 'Tue', intake: 1800, goal: 2000, percentage: 90 },
    { day: 'Wed', intake: 2200, goal: 2000, percentage: 110 },
    { day: 'Thu', intake: 1900, goal: 2000, percentage: 95 },
    { day: 'Fri', intake: 2300, goal: 2000, percentage: 115 },
    { day: 'Sat', intake: 1700, goal: 2000, percentage: 85 },
    { day: 'Sun', intake: 2000, goal: 2000, percentage: 100 }
  ];

  const drinkTypes = [
    { name: 'Water', amount: 800, color: '#3b82f6', icon: Droplets },
    { name: 'Tea', amount: 200, color: '#10b981', icon: Coffee },
    { name: 'Juice', amount: 150, color: '#f59e0b', icon: Apple },
    { name: 'Other', amount: 50, color: '#8b5cf6', icon: Wine }
  ];

  const wellnessStats = [
    {
      title: "Today's Intake",
      value: dailyIntake,
      unit: "ml",
      icon: Droplets,
      color: "text-cyan-500",
      bgColor: "bg-cyan-50",
      trend: "+200ml",
      trendDirection: "up"
    },
    {
      title: "Safety Status",
      value: "Safe",
      unit: "Zone",
      icon: Shield,
      color: "text-green-500",
      bgColor: "bg-green-50",
      trend: "Home",
      trendDirection: "neutral"
    },
    {
      title: "Activity Level",
      value: "High",
      unit: "Active",
      icon: Activity,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      trend: "Playing",
      trendDirection: "neutral"
    },
    {
      title: "Wellness Score",
      value: 92,
      unit: "/100",
      icon: Award,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      trend: "+3 points",
      trendDirection: "up"
    }
  ];

  const wellnessInsights = [
    {
      type: "positive",
      title: "Great Hydration Today",
      description: "Jesby Eliza is maintaining good hydration for healthy development",
      icon: CheckCircle,
      color: "text-green-500"
    },
    {
      type: "warning",
      title: "Activity Reminder",
      description: "Consider encouraging more outdoor activities for better wellness",
      icon: AlertTriangle,
      color: "text-yellow-500"
    },
    {
      type: "info",
      title: "Safe Environment",
      description: "Current location and activity patterns are safe and healthy",
      icon: TrendingUp,
      color: "text-blue-500"
    }
  ];

  const quickAddAmounts = [100, 200, 250, 500];

  const handleAddWater = (amount: number) => {
    setDailyIntake(prev => Math.min(prev + amount, goal * 1.5)); // Cap at 150% of goal
  };

  const handleRemoveWater = (amount: number) => {
    setDailyIntake(prev => Math.max(prev - amount, 0));
  };

  const handleReset = () => {
    setDailyIntake(0);
  };

  const getHydrationStatus = () => {
    if (progressPercentage >= 100) return { status: "Excellent", color: "text-green-500", bgColor: "bg-green-50" };
    if (progressPercentage >= 80) return { status: "Good", color: "text-blue-500", bgColor: "bg-blue-50" };
    if (progressPercentage >= 60) return { status: "Fair", color: "text-yellow-500", bgColor: "bg-yellow-50" };
    return { status: "Needs Improvement", color: "text-red-500", bgColor: "bg-red-50" };
  };

  const status = getHydrationStatus();
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-500">
            Wellness Tracker
          </h1>
          <p className="text-muted-foreground mt-2">
            Track daily wellness and safety for Jesby Eliza
          </p>
              </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Main Hydration Card */}
      <Card className="relative overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Droplets className="h-6 w-6 text-cyan-500" />
                Today's Hydration
              </CardTitle>
              <CardDescription>Track your daily water intake</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`${status.bgColor} ${status.color} border-0`}>
                {status.status}
              </Badge>
              <Button size="sm" variant="outline" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-1" />
                Reset
              </Button>
            </div>
          </div>
            </CardHeader>
            <CardContent>
          <div className="text-center mb-6">
            <div className="relative inline-block">
              <div className="text-5xl font-bold text-cyan-500 mb-2">
                {dailyIntake}
              </div>
              <div className="text-lg text-muted-foreground mb-4">ml</div>
                      <div className="text-sm text-muted-foreground">
                Goal: {goal}ml • Remaining: {remaining}ml
                      </div>
                    </div>
                  </div>
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progressPercentage)}%</span>
                </div>
            <Progress value={progressPercentage} className="h-3" />
              </div>
              
          {/* Quick Add Buttons */}
          <div className="mt-6">
            <h4 className="text-sm font-medium mb-3">Quick Add</h4>
            <div className="flex gap-2 flex-wrap">
              {quickAddAmounts.map((amount) => (
                <Button
                    key={amount} 
                  size="sm"
                      variant="outline" 
                  onClick={() => handleAddWater(amount)}
                  className="flex items-center gap-1"
                    >
                  <Plus className="h-3 w-3" />
                  {amount}ml
                </Button>
              ))}
            </div>
          </div>

          {/* Manual Controls */}
          <div className="mt-4 flex items-center justify-center gap-4">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleRemoveWater(100)}
              disabled={dailyIntake === 0}
            >
              <Minus className="h-4 w-4 mr-1" />
              -100ml
                  </Button>
                  <Button 
              size="sm"
              onClick={() => handleAddWater(100)}
                  >
              <Plus className="h-4 w-4 mr-1" />
              +100ml
                  </Button>
          </div>
            </CardContent>
          </Card>

      {/* Wellness Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {wellnessStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-2xl font-bold">{stat.value}</span>
                      <span className="text-sm text-muted-foreground">{stat.unit}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      {stat.trendDirection === "up" ? (
                        <TrendingUp className="h-3 w-3 text-green-500" />
                      ) : null}
                      <span className={`text-xs ${
                        stat.trendDirection === "up" ? "text-green-500" : 
                        "text-muted-foreground"
                      }`}>
                        {stat.trend}
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
          );
        })}
      </div>
      
      {/* Timeframe Selector */}
      <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">Timeframe:</span>
        <div className="flex gap-1">
          {['today', 'week', 'month'].map((timeframe) => (
            <Button
              key={timeframe}
              variant={selectedTimeframe === timeframe ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedTimeframe(timeframe)}
              className="capitalize"
            >
              {timeframe}
            </Button>
          ))}
                      </div>
                    </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Intake Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-cyan-500" />
              Hourly Intake
            </CardTitle>
            <CardDescription>Water intake throughout the day</CardDescription>
              </CardHeader>
              <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                      <YAxis />
                      <Tooltip
                  formatter={(value) => [`${value} ml`, 'Intake']}
                />
                <Area 
                  type="monotone" 
                  dataKey="intake" 
                  stroke="#06b6d4" 
                  fill="url(#hydrationGradient)" 
                />
                <defs>
                  <linearGradient id="hydrationGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
              </AreaChart>
                  </ResponsiveContainer>
              </CardContent>
            </Card>

        {/* Drink Types Distribution */}
        <Card>
              <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-500" />
              Drink Types
            </CardTitle>
            <CardDescription>Today's beverage breakdown</CardDescription>
              </CardHeader>
              <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={drinkTypes}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="amount"
                >
                  {drinkTypes.map((entry, index) => {
                    const Icon = entry.icon;
                    return (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    );
                  })}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value} ml`, 'Amount']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {drinkTypes.map((drink, index) => {
                const Icon = drink.icon;
                return (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" style={{ color: drink.color }} />
                      <span>{drink.name}</span>
                    </div>
                    <span>{drink.amount}ml</span>
                  </div>
                );
              })}
                        </div>
          </CardContent>
        </Card>
                          </div>

      {/* Weekly Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-green-500" />
            Weekly Overview
          </CardTitle>
          <CardDescription>Daily hydration progress</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [`${value} ml`, name === 'intake' ? 'Intake' : 'Goal']}
              />
              <Bar dataKey="intake" fill="#06b6d4" name="intake" />
              <Bar dataKey="goal" fill="#e5e7eb" name="goal" />
            </BarChart>
          </ResponsiveContainer>
              </CardContent>
            </Card>

      {/* Wellness Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {wellnessInsights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Icon className={`h-5 w-5 mt-0.5 ${insight.color}`} />
                      <div>
                    <h4 className="font-medium">{insight.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                      </div>
                    </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default HydrationTracker; 