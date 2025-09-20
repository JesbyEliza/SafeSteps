import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { PlayCircle, PauseCircle, SkipForward, Volume2, Timer, Heart, Users, MessageSquare, Flame, AlertCircle, ChevronUp, Camera, X, Shield, User, Home, School, Activity } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import PageTitle from '@/components/layout/PageTitle';
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import WebcamStream from "@/components/webcam/WebcamStream";

// Mock WebSocket for real-time updates
class MockWebSocket {
  onmessage: ((event: any) => void) | null = null;
  onopen: (() => void) | null = null;
  onclose: (() => void) | null = null;
  onerror: ((event: any) => void) | null = null;
  readyState: number = 0;
  
  constructor(url: string) {
    setTimeout(() => {
      this.readyState = 1;
      if (this.onopen) this.onopen();
    }, 1000);
  }
  
  send(data: string) {
    console.log('Mock WebSocket send:', data);
  }
  
  close() {
    this.readyState = 3;
    if (this.onclose) this.onclose();
  }
}

// Mock data for child safety activities
const safetyActivities = [
  {
    id: 1,
    name: "Safety Stretches",
    duration: 5,
    description: "Gentle stretching exercises for children",
    category: "warmup",
    difficulty: "easy",
    safetyTips: ["Always warm up before exercise", "Stop if you feel pain", "Stay hydrated"]
  },
  {
    id: 2,
    name: "Balance Games",
    duration: 10,
    description: "Fun balance activities to improve coordination",
    category: "balance",
    difficulty: "medium",
    safetyTips: ["Use a soft surface", "Have an adult nearby", "Start slow"]
  },
  {
    id: 3,
    name: "Safety Drills",
    duration: 15,
    description: "Emergency preparedness exercises",
    category: "safety",
    difficulty: "easy",
    safetyTips: ["Practice regularly", "Stay calm", "Follow instructions"]
  },
  {
    id: 4,
    name: "Coordination Fun",
    duration: 12,
    description: "Activities to improve hand-eye coordination",
    category: "coordination",
    difficulty: "medium",
    safetyTips: ["Clear the area", "Use soft objects", "Take breaks"]
  },
  {
    id: 5,
    name: "Strength Building",
    duration: 8,
    description: "Safe strength exercises for children",
    category: "strength",
    difficulty: "easy",
    safetyTips: ["Use body weight only", "Focus on form", "Don't overexert"]
  }
];

const UserSafetyWorkout = () => {
  const [isLive, setIsLive] = useState(false);
  const [currentActivity, setCurrentActivity] = useState(safetyActivities[0]);
  const [workoutTime, setWorkoutTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState(50);
  const [showWebcam, setShowWebcam] = useState(false);
  const [participants, setParticipants] = useState(12);
  const [heartRate, setHeartRate] = useState(75);
  const [calories, setCalories] = useState(0);
  const [activeTab, setActiveTab] = useState("activities");
  const [safetyAlerts, setSafetyAlerts] = useState<string[]>([]);
  const [workoutHistory, setWorkoutHistory] = useState<any[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const wsRef = useRef<MockWebSocket | null>(null);
  const { theme } = useTheme();

  // Initialize WebSocket connection
  useEffect(() => {
    if (isLive) {
      wsRef.current = new MockWebSocket('ws://localhost:8080');
      
      wsRef.current.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'heartRate') {
          setHeartRate(data.value);
        } else if (data.type === 'calories') {
          setCalories(data.value);
        } else if (data.type === 'safetyAlert') {
          setSafetyAlerts(prev => [...prev, data.message]);
        }
      };
    } else {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    }
  }, [isLive]);

  // Workout timer
  useEffect(() => {
    if (isLive && !isPaused) {
      intervalRef.current = setInterval(() => {
        setWorkoutTime(prev => prev + 1);
        setCalories(prev => prev + 0.5);
        
        // Simulate heart rate changes
        setHeartRate(prev => {
          const change = Math.random() * 4 - 2; // -2 to +2
          return Math.max(60, Math.min(120, prev + change));
        });
        
        // Random safety alerts
        if (Math.random() < 0.01) { // 1% chance per second
          const alerts = [
            "Remember to stay hydrated!",
            "Take a break if you feel tired",
            "Check your posture",
            "Make sure you're in a safe area"
          ];
          const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
          setSafetyAlerts(prev => [...prev, randomAlert]);
        }
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isLive, isPaused]);

  // Recording timer
  useEffect(() => {
    if (isRecording) {
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
        recordingIntervalRef.current = null;
      }
    }

    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    };
  }, [isRecording]);

  const startWorkout = () => {
    setIsLive(true);
    setIsPaused(false);
    setWorkoutTime(0);
    setCalories(0);
    setSafetyAlerts([]);
    toast({
      title: "User Safety Workout Started",
      description: "Safety monitoring is now active",
    });
  };

  const pauseWorkout = () => {
    setIsPaused(!isPaused);
    toast({
      title: isPaused ? "Workout Resumed" : "Workout Paused",
      description: isPaused ? "Safety monitoring continues" : "Workout paused for safety",
    });
  };

  const stopWorkout = () => {
    setIsLive(false);
    setIsPaused(false);
    setIsRecording(false);
    setRecordingTime(0);
    
    // Save workout to history
    const workout = {
      id: Date.now(),
      activity: currentActivity.name,
      duration: workoutTime,
      calories: Math.round(calories),
      date: new Date().toISOString(),
      safetyAlerts: safetyAlerts.length
    };
    
    setWorkoutHistory(prev => [workout, ...prev.slice(0, 9)]);
    
    toast({
      title: "Workout Completed",
      description: `Great job! You burned ${Math.round(calories)} calories safely`,
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatRecordingTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'warmup': return <Activity className="h-4 w-4" />;
      case 'balance': return <Shield className="h-4 w-4" />;
      case 'safety': return <AlertCircle className="h-4 w-4" />;
      case 'coordination': return <Heart className="h-4 w-4" />;
      case 'strength': return <Flame className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20">
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        <PageTitle
          title="User Safety Workout"
          subtitle="Safe and fun physical activities for children with real-time monitoring"
          icon={<Shield className="h-8 w-8 text-red-500" />}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Live Status Card */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <div className={cn(
                    "w-3 h-3 rounded-full",
                    isLive ? "bg-green-500 animate-pulse" : "bg-gray-400"
                  )} />
                  {isLive ? "Live Safety Monitoring" : "Safety Workout Ready"}
                </CardTitle>
                <Badge variant={isLive ? "default" : "secondary"}>
                  {isLive ? "LIVE" : "READY"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">
                    {formatTime(workoutTime)}
                  </div>
                  <div className="text-sm text-gray-600">Duration</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {heartRate} BPM
                  </div>
                  <div className="text-sm text-gray-600">Heart Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {Math.round(calories)}
                  </div>
                  <div className="text-sm text-gray-600">Calories</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {participants}
                  </div>
                  <div className="text-sm text-gray-600">Participants</div>
                </div>
              </div>

              <div className="flex gap-2 mb-4">
                {!isLive ? (
                  <Button onClick={startWorkout} className="flex-1">
                    <PlayCircle className="h-4 w-4 mr-2" />
                    Start Safety Workout
                  </Button>
                ) : (
                  <>
                    <Button 
                      onClick={pauseWorkout} 
                      variant={isPaused ? "default" : "outline"}
                      className="flex-1"
                    >
                      {isPaused ? <PlayCircle className="h-4 w-4 mr-2" /> : <PauseCircle className="h-4 w-4 mr-2" />}
                      {isPaused ? "Resume" : "Pause"}
                    </Button>
                    <Button onClick={stopWorkout} variant="destructive" className="flex-1">
                      <X className="h-4 w-4 mr-2" />
                      Stop
                    </Button>
                  </>
                )}
              </div>

              {/* Safety Alerts */}
              {safetyAlerts.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-semibold text-red-600 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Safety Alerts
                  </h4>
                  <div className="space-y-1 max-h-32 overflow-y-auto">
                    {safetyAlerts.slice(-5).map((alert, index) => (
                      <div key={index} className="text-sm text-red-600 bg-red-50 p-2 rounded">
                        {alert}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Current Activity Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-blue-500" />
                Current Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{currentActivity.name}</h3>
                  <p className="text-sm text-gray-600">{currentActivity.description}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  {getCategoryIcon(currentActivity.category)}
                  <Badge className={getDifficultyColor(currentActivity.difficulty)}>
                    {currentActivity.difficulty}
                  </Badge>
                  <span className="text-sm text-gray-600">
                    {currentActivity.duration} min
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Safety Tips:</h4>
                  <ul className="text-xs space-y-1">
                    {currentActivity.safetyTips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Shield className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="activities">Safety Activities</TabsTrigger>
            <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
            <TabsTrigger value="history">Workout History</TabsTrigger>
          </TabsList>

          <TabsContent value="activities" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {safetyActivities.map((activity) => (
                <Card 
                  key={activity.id} 
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    currentActivity.id === activity.id ? 'ring-2 ring-red-500' : ''
                  }`}
                  onClick={() => setCurrentActivity(activity)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{activity.name}</CardTitle>
                      {getCategoryIcon(activity.category)}
                    </div>
                    <CardDescription>{activity.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge className={getDifficultyColor(activity.difficulty)}>
                        {activity.difficulty}
                      </Badge>
                      <span className="text-sm text-gray-600">
                        {activity.duration} minutes
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-sm">Safety Tips:</h4>
                      <ul className="text-xs space-y-1">
                        {activity.safetyTips.slice(0, 2).map((tip, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Shield className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Real-time Metrics */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-500" />
                    Real-time Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Heart Rate</span>
                        <span>{heartRate} BPM</span>
                      </div>
                      <Progress value={(heartRate - 60) / 60 * 100} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Calories Burned</span>
                        <span>{Math.round(calories)}</span>
                      </div>
                      <Progress value={Math.min(calories / 100, 100)} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Workout Duration</span>
                        <span>{formatTime(workoutTime)}</span>
                      </div>
                      <Progress value={Math.min(workoutTime / 1800, 100)} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Safety Monitoring */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-red-500" />
                    Safety Monitoring
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm font-medium">Safety Zone</span>
                      </div>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm font-medium">Hydration Check</span>
                      </div>
                      <Badge variant="secondary">Good</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm font-medium">Fatigue Level</span>
                      </div>
                      <Badge variant="secondary">Low</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Timer className="h-5 w-5 text-purple-500" />
                  Recent Workouts
                </CardTitle>
              </CardHeader>
              <CardContent>
                {workoutHistory.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No workout history yet. Start your first safety workout!
                  </div>
                ) : (
                  <div className="space-y-3">
                    {workoutHistory.map((workout) => (
                      <div key={workout.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{workout.activity}</h4>
                          <p className="text-sm text-gray-600">
                            {new Date(workout.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{formatTime(workout.duration)}</div>
                          <div className="text-xs text-gray-600">{workout.calories} calories</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default UserSafetyWorkout;
