import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Moon, 
  Bed, 
  Clock, 
  Zap, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle, 
  AlertTriangle, 
  Calendar, 
  BarChart3,
  Brain,
  Download,
  Share2,
  Target,
  Shield,
  MapPin,
  Home,
  School,
  Play,
  Eye
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const SleepInsights = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  // Sample sleep data
  const sleepData = [
    { day: 'Mon', duration: 8.5, quality: 85, deep: 2.1, rem: 1.8 },
    { day: 'Tue', duration: 8.5, quality: 88, deep: 1.8, rem: 1.9 },
    { day: 'Wed', duration: 8.0, quality: 82, deep: 2.3, rem: 1.6 },
    { day: 'Thu', duration: 8.0, quality: 80, deep: 1.9, rem: 1.7 },
    { day: 'Fri', duration: 9.0, quality: 92, deep: 2.5, rem: 1.4 },
    { day: 'Sat', duration: 8.5, quality: 87, deep: 2.0, rem: 1.9 },
    { day: 'Sun', duration: 9.25, quality: 90, deep: 2.4, rem: 2.0 }
  ];

  const sleepStagesData = [
    { name: 'Deep Sleep', value: 2.2, color: '#1e40af', percentage: 25 },
    { name: 'Light Sleep', value: 4.3, color: '#3b82f6', percentage: 50 },
    { name: 'REM Sleep', value: 1.8, color: '#8b5cf6', percentage: 20 },
    { name: 'Awake', value: 0.3, color: '#ef4444', percentage: 5 }
  ];

  const safetyMetrics = [
    {
      title: "Sleep Safety",
      value: "Safe",
      unit: "Zone",
      icon: Shield,
      color: "text-green-500",
      bgColor: "bg-green-50",
      trend: "Home",
      trendDirection: "neutral"
    },
    {
      title: "Sleep Duration",
      value: "8.5",
      unit: "hours",
      icon: Clock,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      trend: "+0.3hrs",
      trendDirection: "up"
    },
    {
      title: "Screen Time",
      value: "1.2",
      unit: "hours",
      icon: Eye,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      trend: "-0.5hrs",
      trendDirection: "down"
    },
    {
      title: "Safety Score",
      value: "94",
      unit: "/100",
      icon: Zap,
      color: "text-green-500",
      bgColor: "bg-green-50",
      trend: "+2%",
      trendDirection: "up"
    }
  ];

  const safetyInsights = [
    {
      type: "positive",
      title: "Safe Sleep Environment",
      description: "Jesby Eliza is sleeping in a safe, monitored environment with consistent patterns",
      icon: CheckCircle,
      color: "text-green-500"
    },
    {
      type: "warning",
      title: "Screen Time Alert",
      description: "Consider reducing screen time before bed for better sleep safety and quality",
      icon: AlertTriangle,
      color: "text-yellow-500"
    },
    {
      type: "info",
      title: "Good Sleep Safety",
      description: "Sleep patterns indicate healthy development and safe sleeping conditions",
      icon: Brain,
      color: "text-blue-500"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
              <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">
            Sleep Safety Monitor
          </h1>
          <p className="text-muted-foreground mt-2">
            Detailed sleep safety analysis for Jesby Eliza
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
      
      {/* Safety Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {safetyMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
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
                      <span className={`text-xs ${
                        metric.trendDirection === "up" ? "text-green-500" : "text-red-500"
                      }`}>
                        {metric.trend}
                      </span>
                </div>
                  </div>
                  <div className={`p-3 rounded-full ${metric.bgColor}`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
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
          {['week', 'month', 'year'].map((timeframe) => (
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

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sleep Duration Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-500" />
              Sleep Duration Trend
            </CardTitle>
            <CardDescription>Daily sleep duration over time</CardDescription>
              </CardHeader>
              <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={sleepData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis domain={[6, 10]} />
                <Tooltip 
                  formatter={(value) => [`${value} hours`, 'Duration']}
                />
                <Area 
                  type="monotone" 
                  dataKey="duration" 
                  stroke="#3b82f6" 
                  fill="url(#sleepGradient)" 
                />
                <defs>
                  <linearGradient id="sleepGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
              </CardContent>
            </Card>
            
        {/* Sleep Stages Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5 text-purple-500" />
              Sleep Stages
            </CardTitle>
            <CardDescription>Average sleep stage distribution</CardDescription>
              </CardHeader>
              <CardContent>
            <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                  data={sleepStagesData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                        dataKey="value"
                      >
                  {sleepStagesData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                <Tooltip 
                  formatter={(value) => [`${value} hours`, 'Duration']}
                />
                    </PieChart>
                  </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {sleepStagesData.map((stage, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: stage.color }}
                    />
                    <span>{stage.name}</span>
                  </div>
                  <span>{stage.value}h ({stage.percentage}%)</span>
                </div>
              ))}
              </div>
            </CardContent>
          </Card>
              </div>

      {/* Safety Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
    </div>
  );
};

export default SleepInsights; 