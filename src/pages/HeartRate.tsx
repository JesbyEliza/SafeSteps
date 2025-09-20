import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Heart, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Play, 
  Pause, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Zap, 
  Target,
  BarChart3,
  LineChart,
  Calendar,
  Download,
  Share2,
  Eye,
  Shield,
  MapPin,
  Phone,
  Home,
  School,
  Car,
  Play as PlayIcon
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart as RechartsLineChart, Line, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const HeartRate = () => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [currentHeartRate, setCurrentHeartRate] = useState(72);
  const [selectedTimeframe, setSelectedTimeframe] = useState('today');

  // Simulate real-time heart rate monitoring
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isMonitoring) {
      interval = setInterval(() => {
        // Simulate heart rate variation (60-100 bpm)
        const variation = Math.random() * 10 - 5;
        const newRate = Math.max(60, Math.min(100, currentHeartRate + variation));
        setCurrentHeartRate(Math.round(newRate));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isMonitoring, currentHeartRate]);

  // Sample child safety monitoring data
  const safetyData = [
    { time: '00:00', rate: 65, zone: 'rest', location: 'Home', activity: 'Sleeping' },
    { time: '02:00', rate: 62, zone: 'rest', location: 'Home', activity: 'Sleeping' },
    { time: '04:00', rate: 68, zone: 'rest', location: 'Home', activity: 'Sleeping' },
    { time: '06:00', rate: 75, zone: 'fat-burn', location: 'Home', activity: 'Getting Ready' },
    { time: '08:00', rate: 85, zone: 'fat-burn', location: 'School', activity: 'Walking to School' },
    { time: '10:00', rate: 78, zone: 'fat-burn', location: 'School', activity: 'In Class' },
    { time: '12:00', rate: 82, zone: 'fat-burn', location: 'School', activity: 'Lunch Break' },
    { time: '14:00', rate: 88, zone: 'cardio', location: 'Playground', activity: 'Playing' },
    { time: '16:00', rate: 92, zone: 'cardio', location: 'Playground', activity: 'Running' },
    { time: '18:00', rate: 95, zone: 'peak', location: 'Home', activity: 'Outdoor Play' },
    { time: '20:00', rate: 85, zone: 'fat-burn', location: 'Home', activity: 'Indoor Activities' },
    { time: '22:00', rate: 72, zone: 'rest', location: 'Home', activity: 'Bedtime' }
  ];

  const weeklyData = [
    { day: 'Mon', avg: 78, min: 62, max: 95, resting: 65 },
    { day: 'Tue', avg: 82, min: 64, max: 98, resting: 67 },
    { day: 'Wed', avg: 75, min: 60, max: 92, resting: 63 },
    { day: 'Thu', avg: 85, min: 66, max: 100, resting: 68 },
    { day: 'Fri', avg: 88, min: 68, max: 102, resting: 70 },
    { day: 'Sat', avg: 72, min: 58, max: 88, resting: 62 },
    { day: 'Sun', avg: 80, min: 64, max: 96, resting: 66 }
  ];

  const heartRateZones = [
    { name: 'Rest', min: 50, max: 60, color: '#3b82f6', percentage: 25 },
    { name: 'Fat Burn', min: 60, max: 70, color: '#10b981', percentage: 35 },
    { name: 'Cardio', min: 70, max: 80, color: '#f59e0b', percentage: 25 },
    { name: 'Peak', min: 80, max: 90, color: '#ef4444', percentage: 15 }
  ];

  const getHeartRateZone = (rate: number) => {
    if (rate < 60) return { name: 'Rest', color: '#3b82f6' };
    if (rate < 70) return { name: 'Fat Burn', color: '#10b981' };
    if (rate < 80) return { name: 'Cardio', color: '#f59e0b' };
    return { name: 'Peak', color: '#ef4444' };
  };

  const currentZone = getHeartRateZone(currentHeartRate);

  const safetyStats = [
    {
      title: "Current Status",
      value: "Safe",
      unit: "Zone",
      icon: Shield,
      color: "text-green-500",
      bgColor: "bg-green-50",
      trend: "Home",
      trendDirection: "neutral"
    },
    {
      title: "Heart Rate",
      value: currentHeartRate,
      unit: "bpm",
      icon: Heart,
      color: "text-red-500",
      bgColor: "bg-red-50",
      trend: "+2 bpm",
      trendDirection: "up"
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
      title: "Safety Score",
      value: 94,
      unit: "/100",
      icon: BarChart3,
      color: "text-green-500",
      bgColor: "bg-green-50",
      trend: "+3 points",
      trendDirection: "up"
    }
  ];

  const safetyInsights = [
    {
      type: "positive",
      title: "Excellent Safety Status",
      description: "Jesby Eliza is in a safe zone with normal heart rate patterns",
      icon: CheckCircle,
      color: "text-green-500"
    },
    {
      type: "warning",
      title: "High Activity Alert",
      description: "Consider monitoring outdoor activities for safety during high heart rate periods",
      icon: AlertTriangle,
      color: "text-yellow-500"
    },
    {
      type: "info",
      title: "Optimal Activity Zone",
      description: "Good balance of active play and rest periods for healthy development",
      icon: Target,
      color: "text-blue-500"
    }
  ];

  const handleStartMonitoring = () => {
    setIsMonitoring(true);
  };

  const handleStopMonitoring = () => {
    setIsMonitoring(false);
  };

  const handleReset = () => {
    setCurrentHeartRate(72);
    setIsMonitoring(false);
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
              <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-pink-500">
            Safety Monitor
          </h1>
          <p className="text-muted-foreground mt-2">
            Real-time safety and activity monitoring for Jesby Eliza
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

      {/* Real-time Monitoring Card */}
      <Card className="relative overflow-hidden">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-green-500" />
                Live Safety Monitor
              </CardTitle>
              <CardDescription>Real-time safety monitoring in progress</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Badge 
                variant={isMonitoring ? "default" : "secondary"}
                className={isMonitoring ? "bg-red-500" : ""}
              >
                {isMonitoring ? "Monitoring" : "Stopped"}
              </Badge>
              <div className="flex gap-1">
                {!isMonitoring ? (
                  <Button size="sm" onClick={handleStartMonitoring}>
                    <Play className="h-4 w-4 mr-1" />
                    Start
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={handleStopMonitoring}>
                    <Pause className="h-4 w-4 mr-1" />
                    Stop
                  </Button>
                )}
                <Button size="sm" variant="outline" onClick={handleReset}>
                  <RotateCcw className="h-4 w-4 mr-1" />
                  Reset
                </Button>
              </div>
            </div>
            </div>
          </CardHeader>
          <CardContent>
          <div className="text-center">
            <div className="relative inline-block">
              <div className="text-6xl font-bold text-red-500 mb-2">
                {currentHeartRate}
              </div>
              <div className="text-lg text-muted-foreground mb-4">BPM</div>
              <div className="flex items-center justify-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: currentZone.color }}
                />
                <span className="text-sm font-medium">{currentZone.name} Zone</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Safety Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {safetyStats.map((stat, index) => {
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
                        <TrendingUp className="h-3 w-3 text-red-500" />
                      ) : stat.trendDirection === "down" ? (
                        <TrendingDown className="h-3 w-3 text-green-500" />
                      ) : null}
                      <span className={`text-xs ${
                        stat.trendDirection === "up" ? "text-red-500" : 
                        stat.trendDirection === "down" ? "text-green-500" : 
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
        {/* Safety Activity Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-5 w-5 text-red-500" />
              Safety Activity Trend
            </CardTitle>
            <CardDescription>24-hour safety and activity monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={safetyData}>
                <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                <YAxis domain={[50, 110]} />
                <Tooltip 
                  formatter={(value, name) => {
                    if (name === 'rate') return [`${value} bpm`, 'Heart Rate'];
                    if (name === 'location') return [value, 'Location'];
                    if (name === 'activity') return [value, 'Activity'];
                    return [value, name];
                  }}
                  labelFormatter={(label) => `Time: ${label}`}
                />
                <Line 
                    type="monotone" 
                  dataKey="rate" 
                    stroke="#ef4444" 
                  strokeWidth={3}
                  dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                  />
              </RechartsLineChart>
              </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Safety Zones */}
        <Card>
              <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-500" />
              Safety Zones
            </CardTitle>
            <CardDescription>Time spent in different safety zones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
              {heartRateZones.map((zone, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{zone.name}</span>
                    <span>{zone.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${zone.percentage}%`, 
                        backgroundColor: zone.color 
                      }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {zone.min}-{zone.max} bpm
                      </div>
                    </div>
                  ))}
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
          <CardDescription>Average heart rate by day</CardDescription>
            </CardHeader>
            <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
                    <YAxis />
              <Tooltip 
                formatter={(value, name) => [`${value} bpm`, name === 'avg' ? 'Average' : name]}
              />
              <Bar dataKey="avg" fill="#ef4444" name="avg" />
                    </BarChart>
                  </ResponsiveContainer>
              </CardContent>
            </Card>
            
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

export default HeartRate;