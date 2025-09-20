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
  Mic as MicIcon, Volume2, VolumeX, Headphones, Speaker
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

// Mock data for child safety voice assistant
const voiceCommands = [
  {
    id: 1,
    command: "Help me",
    description: "Get immediate safety assistance",
    category: "emergency",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    usage: 15,
    lastUsed: "2 minutes ago"
  },
  {
    id: 2,
    command: "I'm scared",
    description: "Express fear and get comfort",
    category: "emotional",
    icon: Heart,
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    usage: 8,
    lastUsed: "1 hour ago"
  },
  {
    id: 3,
    command: "Where are you",
    description: "Locate parent or guardian",
    category: "location",
    icon: MapPin,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    usage: 12,
    lastUsed: "30 minutes ago"
  },
  {
    id: 4,
    command: "Call mom",
    description: "Contact parent immediately",
    category: "communication",
    icon: Phone,
    color: "text-green-500",
    bgColor: "bg-green-50",
    usage: 20,
    lastUsed: "5 minutes ago"
  },
  {
    id: 5,
    command: "I'm lost",
    description: "Get help when lost",
    category: "emergency",
    icon: MapPin,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    usage: 3,
    lastUsed: "2 days ago"
  },
  {
    id: 6,
    command: "What should I do",
    description: "Get safety guidance",
    category: "guidance",
    icon: BookOpen,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    usage: 25,
    lastUsed: "10 minutes ago"
  }
];

const voiceStats = {
  totalCommands: 6,
  commandsToday: 15,
  averageResponseTime: 1.2,
  accuracy: 94,
  activeTime: "2h 30m",
  emergencyCalls: 2
};

const recentConversations = [
  {
    id: 1,
    child: "Help me, I'm scared",
    assistant: "I'm here to help you. Take a deep breath and tell me what's making you feel scared. You're safe, and I'll help you through this.",
    time: "2 minutes ago",
    category: "emotional",
    sentiment: "fear"
  },
  {
    id: 2,
    child: "Where is mom?",
    assistant: "I can help you contact your mom. Let me call her for you right now. She'll be so happy to hear from you!",
    time: "5 minutes ago",
    category: "location",
    sentiment: "neutral"
  },
  {
    id: 3,
    child: "What should I do if someone I don't know talks to me?",
    assistant: "Great question! If someone you don't know talks to you, remember: 1) Don't go with them, 2) Tell a trusted adult, 3) Stay in a safe place. You're being very smart by asking!",
    time: "10 minutes ago",
    category: "guidance",
    sentiment: "positive"
  },
  {
    id: 4,
    child: "I'm lost in the store",
    assistant: "Don't worry, I'm here to help! Stay where you are and look for a store employee or security guard. I'll also alert your parents right away.",
    time: "15 minutes ago",
    category: "emergency",
    sentiment: "fear"
  }
];

const ChildSafetyVoiceAssistant = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentCommand, setCurrentCommand] = useState("");

  useEffect(() => {
    // Simulate voice assistant activity
    const interval = setInterval(() => {
      if (isListening) {
        // Simulate processing
        setTimeout(() => {
          setIsListening(false);
          setIsSpeaking(true);
          setTimeout(() => setIsSpeaking(false), 2000);
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isListening]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'emergency': return 'text-red-600';
      case 'emotional': return 'text-pink-600';
      case 'location': return 'text-blue-600';
      case 'communication': return 'text-green-600';
      case 'guidance': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'fear': return 'bg-red-100 text-red-800';
      case 'positive': return 'bg-green-100 text-green-800';
      case 'neutral': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const startListening = () => {
    setIsListening(true);
    setCurrentCommand("Listening...");
  };

  const stopListening = () => {
    setIsListening(false);
    setCurrentCommand("");
  };

  const filteredCommands = voiceCommands.filter(command => {
    if (selectedCategory === "all") return true;
    return command.category === selectedCategory;
  });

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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Voice Assistant
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <MicIcon className="h-8 w-8 text-red-500" />
                  Safety Voice Assistant
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  AI-powered voice assistant designed specifically for child safety, 
                  providing immediate help, comfort, and guidance through natural conversation.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Voice Status</span>
                      <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-blue-500 animate-pulse' : isSpeaking ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                    </div>
                    <Badge className={isListening ? 'bg-blue-100 text-blue-800' : isSpeaking ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {isListening ? 'LISTENING' : isSpeaking ? 'SPEAKING' : 'READY'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={isListening ? stopListening : startListening}
                    variant={isListening ? 'destructive' : 'default'}
                    size="lg"
                  >
                    {isListening ? (
                      <>
                        <VolumeX className="h-4 w-4 mr-2" />
                        Stop Listening
                      </>
                    ) : (
                      <>
                        <MicIcon className="h-4 w-4 mr-2" />
                        Start Listening
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Voice Interface */}
        <motion.div 
          className="mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${isListening ? 'bg-blue-100 animate-pulse' : isSpeaking ? 'bg-green-100 animate-pulse' : 'bg-gray-100'}`}>
                  <MicIcon className={`h-12 w-12 ${isListening ? 'text-blue-500' : isSpeaking ? 'text-green-500' : 'text-gray-500'}`} />
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    {isListening ? 'Listening...' : isSpeaking ? 'Speaking...' : 'Ready to Help'}
                  </h3>
                  <p className="text-gray-600">
                    {isListening ? 'Say something and I\'ll help you!' : 
                     isSpeaking ? 'I\'m responding to you...' : 
                     'Press the button and speak to get safety help'}
                  </p>
                </div>

                {currentCommand && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Processing:</strong> {currentCommand}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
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
                <CardTitle className="text-sm font-medium">Commands Today</CardTitle>
                <MicIcon className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{voiceStats.commandsToday}</div>
                <p className="text-xs text-muted-foreground">
                  Voice interactions
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Response Time</CardTitle>
                <Zap className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{voiceStats.averageResponseTime}s</div>
                <p className="text-xs text-muted-foreground">
                  Average response
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Accuracy</CardTitle>
                <Target className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{voiceStats.accuracy}%</div>
                <p className="text-xs text-muted-foreground">
                  Voice recognition
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Emergency Calls</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{voiceStats.emergencyCalls}</div>
                <p className="text-xs text-muted-foreground">
                  Today's emergencies
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="commands">Voice Commands</TabsTrigger>
            <TabsTrigger value="conversations">Conversations</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Quick Commands */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-blue-500" />
                      Quick Commands
                    </CardTitle>
                    <CardDescription>
                      Most used safety voice commands
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {voiceCommands.slice(0, 4).map((command) => (
                        <div key={command.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className={`p-2 rounded-lg ${command.bgColor}`}>
                            <command.icon className={`h-4 w-4 ${command.color}`} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">"{command.command}"</h4>
                            <p className="text-xs text-gray-600">{command.description}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-gray-500">{command.usage} uses</div>
                            <div className="text-xs text-gray-400">{command.lastUsed}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Recent Activity */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-green-500" />
                      Recent Activity
                    </CardTitle>
                    <CardDescription>
                      Latest voice interactions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentConversations.slice(0, 3).map((conversation) => (
                        <div key={conversation.id} className="p-3 border rounded-lg">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                              <User className="h-4 w-4 text-blue-600" />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium mb-1">"{conversation.child}"</p>
                              <p className="text-xs text-gray-600 mb-2">{conversation.assistant}</p>
                              <div className="flex items-center gap-2">
                                <Badge className={getSentimentColor(conversation.sentiment)}>
                                  {conversation.sentiment}
                                </Badge>
                                <span className="text-xs text-gray-500">{conversation.time}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="commands" className="space-y-6">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
              >
                All Commands
              </Button>
              <Button
                variant={selectedCategory === "emergency" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("emergency")}
              >
                Emergency
              </Button>
              <Button
                variant={selectedCategory === "emotional" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("emotional")}
              >
                Emotional
              </Button>
              <Button
                variant={selectedCategory === "location" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("location")}
              >
                Location
              </Button>
              <Button
                variant={selectedCategory === "communication" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("communication")}
              >
                Communication
              </Button>
              <Button
                variant={selectedCategory === "guidance" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("guidance")}
              >
                Guidance
              </Button>
            </div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {filteredCommands.map((command) => (
                <motion.div key={command.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${command.bgColor}`}>
                          <command.icon className={`h-6 w-6 ${command.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">"{command.command}"</CardTitle>
                          <CardDescription>{command.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Category:</span>
                          <Badge className={`${getCategoryColor(command.category).replace('text-', 'bg-').replace('-600', '-100')} ${getCategoryColor(command.category)} border-0`}>
                            {command.category}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Usage:</span>
                          <span className="text-sm font-semibold">{command.usage} times</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Last used:</span>
                          <span className="text-sm text-gray-500">{command.lastUsed}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <MicIcon className="h-4 w-4 mr-2" />
                        Try Command
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="conversations" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {recentConversations.map((conversation) => (
                <motion.div key={conversation.id} variants={itemVariants}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <User className="h-5 w-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-semibold">Child</h4>
                              <Badge className={getSentimentColor(conversation.sentiment)}>
                                {conversation.sentiment}
                              </Badge>
                              <span className="text-xs text-gray-500">{conversation.time}</span>
                            </div>
                            <p className="text-gray-700 mb-3">"{conversation.child}"</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                            <Bot className="h-5 w-5 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-2">Safety Assistant</h4>
                            <p className="text-gray-700">{conversation.assistant}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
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
                      <Settings className="h-5 w-5 text-blue-500" />
                      Voice Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Voice Recognition</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Auto-Response</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Voice Speed</span>
                      <Select defaultValue="normal">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="slow">Slow</SelectItem>
                          <SelectItem value="normal">Normal</SelectItem>
                          <SelectItem value="fast">Fast</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Language</span>
                      <Select defaultValue="en">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-red-500" />
                      Safety Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Detection</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Active
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Parent Notifications</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Location Tracking</span>
                      <Button variant="outline" size="sm">
                        <MapPin className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Privacy Mode</span>
                      <Button variant="outline" size="sm">
                        <Lock className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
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

export default ChildSafetyVoiceAssistant;
