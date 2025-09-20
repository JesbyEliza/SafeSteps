import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { Button } from '../components/ui/button';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Badge } from '../components/ui/badge';
import { Heart, Activity, Droplets, Wind, Watch, LayoutDashboard, RefreshCw, Clock, CalendarClock, AlertTriangle, ArrowUp, ArrowDown, Shield, Zap, BarChart2, User, Home, School, Users, Eye, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock real-time data simulation for child safety
const generateSafetyData = () => {
  return {
    heartRate: Math.floor(Math.random() * 25) + 65, // 65-90 bpm for children
    spO2: Math.floor(Math.random() * 5) + 95, // 95-100%
    steps: Math.floor(Math.random() * 500) + (Math.floor(Date.now() / 3600000) % 24) * 500,
    calories: Math.floor(Math.random() * 50) + (Math.floor(Date.now() / 3600000) % 24) * 50,
    bloodPressure: {
      systolic: Math.floor(Math.random() * 20) + 100, // 100-120 for children
      diastolic: Math.floor(Math.random() * 15) + 60, // 60-75 for children
    },
    temperature: 36.5 + Math.random() * 1.5, // 36.5-38°C
    safetyScore: Math.floor(Math.random() * 20) + 80, // 80-100 safety score
    locationAccuracy: Math.floor(Math.random() * 10) + 90, // 90-100%
    emergencyContacts: Math.floor(Math.random() * 3) + 2, // 2-5 contacts
    safetyAlerts: Math.floor(Math.random() * 3), // 0-2 alerts
    screenTime: Math.floor(Math.random() * 120) + 30, // 30-150 minutes
    outdoorTime: Math.floor(Math.random() * 180) + 60, // 60-240 minutes
    sleepQuality: Math.floor(Math.random() * 20) + 80, // 80-100%
    hydration: Math.floor(Math.random() * 20) + 80, // 80-100%
  };
};

// Generate historical data for charts
const generateHistoricalData = () => {
  const data = [];
  const now = new Date();
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      hour: time.getHours(),
      heartRate: Math.floor(Math.random() * 25) + 65,
      spO2: Math.floor(Math.random() * 5) + 95,
      steps: Math.floor(Math.random() * 1000) + 500,
      calories: Math.floor(Math.random() * 100) + 50,
      safetyScore: Math.floor(Math.random() * 20) + 80,
      temperature: 36.5 + Math.random() * 1.5,
      screenTime: Math.floor(Math.random() * 60) + 30,
      outdoorTime: Math.floor(Math.random() * 120) + 60,
    });
  }
  
  return data;
};

const generateWeeklyData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(day => ({
    day,
    safetyScore: Math.floor(Math.random() * 20) + 80,
    activities: Math.floor(Math.random() * 5) + 3,
    outdoorTime: Math.floor(Math.random() * 180) + 60,
    screenTime: Math.floor(Math.random() * 120) + 30,
    sleepHours: Math.floor(Math.random() * 3) + 8,
  }));
};

const UserSafetyStatsDashboard = () => {
  const [currentData, setCurrentData] = useState(generateSafetyData());
  const [historicalData, setHistoricalData] = useState(generateHistoricalData());
  const [weeklyData, setWeeklyData] = useState(generateWeeklyData());
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [activeTab, setActiveTab] = useState('overview');
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'info', message: 'User is in safe zone', time: '2 min ago', icon: Shield },
    { id: 2, type: 'warning', message: 'Screen time limit approaching', time: '5 min ago', icon: Eye },
    { id: 3, type: 'success', message: 'Daily outdoor activity completed', time: '10 min ago', icon: Activity },
  ]);

  // Real-time data updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setCurrentData(generateSafetyData());
      setLastUpdate(new Date());
      
      // Occasionally update historical data
      if (Math.random() < 0.3) {
        setHistoricalData(generateHistoricalData());
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isLive]);

  const toggleLiveMode = () => {
    setIsLive(!isLive);
  };

  const refreshData = () => {
    setCurrentData(generateSafetyData());
    setHistoricalData(generateHistoricalData());
    setWeeklyData(generateWeeklyData());
    setLastUpdate(new Date());
  };

  const getSafetyStatus = (score: number) => {
    if (score >= 90) return { status: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-100' };
    if (score >= 80) return { status: 'Good', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    if (score >= 70) return { status: 'Fair', color: 'text-orange-600', bgColor: 'bg-orange-100' };
    return { status: 'Needs Attention', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const safetyStatus = getSafetyStatus(currentData.safetyScore);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <Shield className="h-8 w-8 text-red-500" />
              User Safety Stats Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">
              Real-time monitoring and analytics for child safety and wellness
            </p>
          </div>
          
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
              <span className="text-sm font-medium">
                {isLive ? 'Live' : 'Paused'}
              </span>
            </div>
            <Button onClick={toggleLiveMode} variant={isLive ? 'destructive' : 'default'}>
              {isLive ? 'Pause' : 'Resume'} Monitoring
            </Button>
            <Button onClick={refreshData} variant="outline" size="sm">
              <RefreshCw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Live Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Safety Score</CardTitle>
              <Shield className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentData.safetyScore}</div>
              <div className="flex items-center gap-2 mt-1">
                <Badge className={`${safetyStatus.bgColor} ${safetyStatus.color} border-0`}>
                  {safetyStatus.status}
                </Badge>
                <Progress value={currentData.safetyScore} className="w-16 h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Heart Rate</CardTitle>
              <Heart className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentData.heartRate} BPM</div>
              <p className="text-xs text-muted-foreground">
                {currentData.heartRate < 70 ? 'Resting' : currentData.heartRate < 100 ? 'Active' : 'High Activity'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Steps Today</CardTitle>
              <Activity className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentData.steps.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Goal: 10,000 steps
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Calories</CardTitle>
              <Zap className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{currentData.calories}</div>
              <p className="text-xs text-muted-foreground">
                Burned today
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="safety">Safety Metrics</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="wellness">Wellness</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Safety Score Trend */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart2 className="h-5 w-5 text-blue-500" />
                    Safety Score Trend (24h)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={historicalData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis domain={[60, 100]} />
                      <Tooltip />
                      <Line 
                        type="monotone" 
                        dataKey="safetyScore" 
                        stroke="#ef4444" 
                        strokeWidth={2}
                        dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Weekly Activity Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-green-500" />
                    Weekly Activity Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="activities" fill="#10b981" />
                      <Bar dataKey="outdoorTime" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Recent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  Recent Safety Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 p-3 border rounded-lg"
                    >
                      <alert.icon className="h-5 w-5 text-blue-500" />
                      <div className="flex-1">
                        <p className="font-medium">{alert.message}</p>
                        <p className="text-sm text-gray-500">{alert.time}</p>
                      </div>
                      <Badge variant="secondary">{alert.type}</Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="safety" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Location Safety */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="h-5 w-5 text-green-500" />
                    Location Safety
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Accuracy</span>
                        <span>{currentData.locationAccuracy}%</span>
                      </div>
                      <Progress value={currentData.locationAccuracy} className="h-2" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Safe Zone</span>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Contacts</span>
                      <span className="font-semibold">{currentData.emergencyContacts}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Safety Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    Safety Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-600">
                        {currentData.safetyAlerts}
                      </div>
                      <p className="text-sm text-gray-600">Active Alerts</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Critical</span>
                        <span className="text-red-600 font-semibold">0</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Warning</span>
                        <span className="text-yellow-600 font-semibold">{currentData.safetyAlerts}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Info</span>
                        <span className="text-blue-600 font-semibold">2</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Privacy Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5 text-purple-500" />
                    Privacy & Security
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Data Encryption</span>
                      <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Location Sharing</span>
                      <Badge className="bg-blue-100 text-blue-800">Limited</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Access</span>
                      <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Parental Controls</span>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Activity Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-500" />
                    Daily Activity (24h)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={historicalData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="steps" 
                        stackId="1" 
                        stroke="#3b82f6" 
                        fill="#3b82f6" 
                        fillOpacity={0.6}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="calories" 
                        stackId="2" 
                        stroke="#10b981" 
                        fill="#10b981" 
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Activity Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart2 className="h-5 w-5 text-green-500" />
                    Activity Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Steps Today</span>
                      <span className="font-semibold">{currentData.steps.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Calories Burned</span>
                      <span className="font-semibold">{currentData.calories}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Outdoor Time</span>
                      <span className="font-semibold">{currentData.outdoorTime} min</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Screen Time</span>
                      <span className="font-semibold">{currentData.screenTime} min</span>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Daily Goal Progress</span>
                        <span>{Math.round((currentData.steps / 10000) * 100)}%</span>
                      </div>
                      <Progress value={(currentData.steps / 10000) * 100} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="wellness" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Sleep Quality */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-indigo-500" />
                    Sleep Quality
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-indigo-600">
                        {currentData.sleepQuality}%
                      </div>
                      <p className="text-sm text-gray-600">Sleep Quality Score</p>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Quality</span>
                        <span>{currentData.sleepQuality}%</span>
                      </div>
                      <Progress value={currentData.sleepQuality} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Hydration */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-blue-500" />
                    Hydration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">
                        {currentData.hydration}%
                      </div>
                      <p className="text-sm text-gray-600">Hydration Level</p>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Hydration</span>
                        <span>{currentData.hydration}%</span>
                      </div>
                      <Progress value={currentData.hydration} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Temperature */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wind className="h-5 w-5 text-orange-500" />
                    Body Temperature
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-600">
                        {currentData.temperature.toFixed(1)}°C
                      </div>
                      <p className="text-sm text-gray-600">Current Temperature</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Status</span>
                      <Badge className={
                        currentData.temperature < 37.5 
                          ? "bg-green-100 text-green-800" 
                          : "bg-yellow-100 text-yellow-800"
                      }>
                        {currentData.temperature < 37.5 ? "Normal" : "Elevated"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          Last updated: {lastUpdate.toLocaleTimeString()} | 
          {isLive ? ' Live monitoring active' : ' Monitoring paused'}
        </div>
      </div>
    </div>
  );
};

export default UserSafetyStatsDashboard;
