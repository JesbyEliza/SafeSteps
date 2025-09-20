import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Heart, 
  Activity, 
  Moon, 
  Droplets, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Download, 
  Share2, 
  Calendar,
  Clock,
  Target,
  Award,
  Zap,
  Users,
  Eye,
  BookOpen,
  MapPin,
  Phone,
  Home,
  School,
  Car,
  Play
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const HealthReport = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Sample child safety data
  const safetyMetrics = [
    { 
      title: "Safety Score", 
      value: "94", 
      unit: "/100", 
      trend: "+3%", 
      trendDirection: "up",
      icon: Shield,
      color: "text-green-500",
      bgColor: "bg-green-50",
      description: "Excellent safety status"
    },
    { 
      title: "Location Status", 
      value: "Safe", 
      unit: "Zone", 
      trend: "Home", 
      trendDirection: "neutral",
      icon: MapPin,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      description: "Currently at home"
    },
    { 
      title: "Screen Time", 
      value: "2.5", 
      unit: "hrs", 
      trend: "-0.5hrs", 
      trendDirection: "down",
      icon: Eye,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      description: "Daily screen usage"
    },
    { 
      title: "Activity Level", 
      value: "High", 
      unit: "Active", 
      trend: "+15min", 
      trendDirection: "up",
      icon: Activity,
      color: "text-green-500",
      bgColor: "bg-green-50",
      description: "Outdoor play time"
    }
  ];

  const weeklySafetyData = [
    { day: 'Mon', safety: 88, location: 95, screenTime: 2.5, activity: 4.2 },
    { day: 'Tue', safety: 90, location: 98, screenTime: 2.0, activity: 4.8 },
    { day: 'Wed', safety: 85, location: 92, screenTime: 3.0, activity: 3.5 },
    { day: 'Thu', safety: 92, location: 96, screenTime: 2.2, activity: 4.5 },
    { day: 'Fri', safety: 94, location: 99, screenTime: 1.8, activity: 5.0 },
    { day: 'Sat', safety: 89, location: 93, screenTime: 2.8, activity: 3.8 },
    { day: 'Sun', safety: 91, location: 97, screenTime: 2.1, activity: 4.3 }
  ];

  const activityData = [
    { name: 'Home', value: 40, color: '#3b82f6' },
    { name: 'School', value: 30, color: '#10b981' },
    { name: 'Playground', value: 20, color: '#f59e0b' },
    { name: 'Library', value: 8, color: '#8b5cf6' },
    { name: 'Other', value: 2, color: '#6b7280' }
  ];

  const safetyZonesData = [
    { name: 'Home Zone', value: 40, color: '#1e40af' },
    { name: 'School Zone', value: 30, color: '#3b82f6' },
    { name: 'Playground', value: 20, color: '#8b5cf6' },
    { name: 'Unsafe Areas', value: 10, color: '#ef4444' }
  ];

  const safetyInsights = [
    {
      type: "positive",
      title: "Excellent Safety Record",
      description: "No safety incidents reported in the past week",
      icon: CheckCircle,
      color: "text-green-500"
    },
    {
      type: "warning",
      title: "Screen Time Alert",
      description: "Consider reducing screen time to improve focus and safety awareness",
      icon: AlertTriangle,
      color: "text-yellow-500"
    },
    {
      type: "positive",
      title: "Location Tracking Active",
      description: "GPS monitoring is working perfectly for real-time safety",
      icon: CheckCircle,
      color: "text-green-500"
    },
    {
      type: "info",
      title: "High Activity Level",
      description: "Good balance of outdoor activities and safe indoor play",
      icon: TrendingUp,
      color: "text-blue-500"
    }
  ];

  const recommendations = [
    {
      title: "Increase Outdoor Safety Training",
      description: "Practice road safety and stranger danger awareness",
      priority: "high",
      icon: Shield
    },
    {
      title: "Screen Time Management",
      description: "Set stricter limits on device usage for better focus",
      priority: "medium",
      icon: Eye
    },
    {
      title: "Emergency Contact Update",
      description: "Review and update emergency contact information",
      priority: "low",
      icon: Phone
    }
  ];
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">
            Safety Report
          </h1>
          <p className="text-muted-foreground mt-2">
            Comprehensive child safety analytics for Jesby Eliza
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Period Selector */}
          <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">Report Period:</span>
        <div className="flex gap-1">
          {['day', 'week', 'month', 'year'].map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedPeriod(period)}
              className="capitalize"
            >
              {period}
            </Button>
          ))}
        </div>
          </div>
          
      {/* Safety Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {safetyMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-2xl font-bold">{metric.value}</span>
                      <span className="text-sm text-muted-foreground">{metric.unit}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      {metric.trendDirection === "up" ? (
                        <TrendingUp className="h-3 w-3 text-green-500" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-500" />
                      )}
                      <span className={`text-xs ${metric.trendDirection === "up" ? "text-green-500" : "text-red-500"}`}>
                        {metric.trend}
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${metric.bgColor}`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{metric.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
            
      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Safety Trends Chart */}
            <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-500" />
              Safety Trends
            </CardTitle>
            <CardDescription>Weekly safety metrics overview</CardDescription>
              </CardHeader>
              <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklySafetyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                      <Tooltip />
                <Area 
                        type="monotone" 
                  dataKey="safety" 
                  stackId="1" 
                  stroke="#3b82f6" 
                  fill="url(#safetyGradient)" 
                />
                <defs>
                  <linearGradient id="safetyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Location Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-green-500" />
              Location Distribution
            </CardTitle>
            <CardDescription>Time spent in different safety zones</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={activityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                        dataKey="value" 
                >
                  {activityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
                  </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analysis Tabs */}
      <Tabs defaultValue="insights" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="insights">Safety Insights</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
          <TabsTrigger value="goals">Goals Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {safetyInsights.map((insight, index) => {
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
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="space-y-4">
            {recommendations.map((rec, index) => {
              const Icon = rec.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Icon className="h-5 w-5 mt-0.5 text-blue-500" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{rec.title}</h4>
                          <Badge 
                            variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}
                          >
                            {rec.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                      </div>
                </div>
              </CardContent>
            </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Safety Score Comparison</CardTitle>
              <CardDescription>Compare with previous periods</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklySafetyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="safety" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-500" />
                  Weekly Goals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Safety Training</span>
                    <span>3/4 hours</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Screen Time Limit</span>
                    <span>2.5/3 hours</span>
                  </div>
                  <Progress value={83} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Outdoor Activity</span>
                    <span>4.2/4 hours</span>
                  </div>
                  <Progress value={105} className="h-2" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-green-500" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">7-day safety streak</span>
                  </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Screen time goal met</span>
                  </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Location tracking active</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HealthReport; 