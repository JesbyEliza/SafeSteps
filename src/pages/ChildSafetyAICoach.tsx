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
  Send, Smile, Frown, ThumbsUp, ThumbsDown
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

// Mock data for child safety AI coach
const chatMessages = [
  {
    id: 1,
    sender: "child",
    message: "I'm scared of the dark. What should I do?",
    time: "2:30 PM",
    sentiment: "fear"
  },
  {
    id: 2,
    sender: "coach",
    message: "I understand that the dark can feel scary sometimes. That's completely normal! Here are some things that can help: 1) Use a nightlight, 2) Keep a favorite toy nearby, 3) Remember that you're safe in your room, 4) Practice deep breathing. Would you like me to teach you a calming technique?",
    time: "2:31 PM",
    sentiment: "supportive"
  },
  {
    id: 3,
    sender: "child",
    message: "Yes, please teach me!",
    time: "2:32 PM",
    sentiment: "positive"
  },
  {
    id: 4,
    sender: "coach",
      message: "Great! Let's try the '4-7-8' breathing technique: 1) Breathe in for 4 counts, 2) Hold your breath for 7 counts, 3) Breathe out for 8 counts. Repeat this 3 times. This helps your body feel calm and safe. Try it now!",
    time: "2:33 PM",
    sentiment: "helpful"
  },
  {
    id: 5,
    sender: "child",
    message: "Thank you! I feel better now.",
    time: "2:35 PM",
    sentiment: "grateful"
  },
  {
    id: 6,
    sender: "coach",
    message: "You're very welcome! I'm proud of you for trying the breathing technique. Remember, you can always talk to me when you feel scared or need help. You're doing great! 🌟",
    time: "2:36 PM",
    sentiment: "encouraging"
  }
];

const safetyTopics = [
  {
    id: 1,
    title: "Stranger Danger",
    description: "Learn how to stay safe around people you don't know",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    difficulty: "Easy",
    completed: true
  },
  {
    id: 2,
    title: "Fire Safety",
    description: "Important rules for fire prevention and escape",
    icon: Flame,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    difficulty: "Medium",
    completed: false
  },
  {
    id: 3,
    title: "Water Safety",
    description: "Stay safe around pools, lakes, and oceans",
    icon: Waves,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    difficulty: "Easy",
    completed: true
  },
  {
    id: 4,
    title: "Internet Safety",
    description: "How to stay safe online and protect your privacy",
    icon: Lock,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    difficulty: "Medium",
    completed: false
  },
  {
    id: 5,
    title: "Emergency Numbers",
    description: "Learn important emergency contact numbers",
    icon: Phone,
    color: "text-green-500",
    bgColor: "bg-green-50",
    difficulty: "Easy",
    completed: true
  },
  {
    id: 6,
    title: "Bullying Prevention",
    description: "How to handle and prevent bullying situations",
    icon: Shield,
    color: "text-indigo-500",
    bgColor: "bg-indigo-50",
    difficulty: "Medium",
    completed: false
  }
];

const coachStats = {
  totalSessions: 45,
  safetyTopics: 6,
  completedTopics: 3,
  averageRating: 4.8,
  totalMessages: 234,
  emergencyAssistance: 2
};

const ChildSafetyAICoach = () => {
  const [activeTab, setActiveTab] = useState("chat");
  const [isOnline, setIsOnline] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState(chatMessages);
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const childMessage = {
      id: messages.length + 1,
      sender: "child",
      message: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sentiment: "neutral"
    };

    setMessages(prev => [...prev, childMessage]);
    setNewMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const coachResponse = {
        id: messages.length + 2,
        sender: "coach",
        message: "I understand your concern. Let me help you with that. Safety is very important, and I'm here to guide you through any questions or worries you might have. What specific aspect would you like to learn more about?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sentiment: "helpful"
      };
      setMessages(prev => [...prev, coachResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'fear': return <Frown className="h-4 w-4 text-red-500" />;
      case 'positive': return <Smile className="h-4 w-4 text-green-500" />;
      case 'grateful': return <ThumbsUp className="h-4 w-4 text-blue-500" />;
      case 'supportive': return <Heart className="h-4 w-4 text-pink-500" />;
      case 'helpful': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'encouraging': return <Star className="h-4 w-4 text-yellow-500" />;
      default: return <MessageSquare className="h-4 w-4 text-gray-500" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety AI Coach
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Bot className="h-8 w-8 text-red-500" />
                  Safety AI Coach
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Your personal AI safety coach providing guidance, support, and education 
                  to help children learn important safety skills and build confidence.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium">Coach Status</span>
                      <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                    </div>
                    <Badge className={isOnline ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {isOnline ? 'ONLINE' : 'OFFLINE'}
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={() => setIsOnline(!isOnline)}
                    variant={isOnline ? 'destructive' : 'default'}
                  >
                    {isOnline ? 'Go Offline' : 'Go Online'}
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
                <CardTitle className="text-sm font-medium">Sessions</CardTitle>
                <MessageSquare className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{coachStats.totalSessions}</div>
                <p className="text-xs text-muted-foreground">
                  Total coaching sessions
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Topics Completed</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{coachStats.completedTopics}/{coachStats.safetyTopics}</div>
                <p className="text-xs text-muted-foreground">
                  Safety topics learned
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rating</CardTitle>
                <Star className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{coachStats.averageRating}</div>
                <p className="text-xs text-muted-foreground">
                  Average satisfaction
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Messages</CardTitle>
                <Bot className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{coachStats.totalMessages}</div>
                <p className="text-xs text-muted-foreground">
                  Total conversations
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="topics">Safety Topics</TabsTrigger>
            <TabsTrigger value="progress">Progress</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Chat Interface */}
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-blue-500" />
                      Safety Coach Chat
                    </CardTitle>
                    <CardDescription>
                      Chat with your AI safety coach for guidance and support
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Messages */}
                      <div className="h-96 overflow-y-auto space-y-4 pr-2">
                        {messages.map((message) => (
                          <div key={message.id} className={`flex ${message.sender === 'child' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`flex items-start gap-3 max-w-xs lg:max-w-md ${message.sender === 'child' ? 'flex-row-reverse' : 'flex-row'}`}>
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className={message.sender === 'child' ? 'bg-blue-500' : 'bg-green-500'}>
                                  {message.sender === 'child' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                                </AvatarFallback>
                              </Avatar>
                              <div className={`p-3 rounded-lg ${message.sender === 'child' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-900'}`}>
                                <p className="text-sm">{message.message}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="text-xs opacity-75">{message.time}</span>
                                  {getSentimentIcon(message.sentiment)}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {isTyping && (
                          <div className="flex justify-start">
                            <div className="flex items-start gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-green-500">
                                  <Bot className="h-4 w-4" />
                                </AvatarFallback>
                              </Avatar>
                              <div className="p-3 rounded-lg bg-gray-100">
                                <div className="flex items-center gap-1">
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Message Input */}
                      <div className="flex gap-2">
                        <Input
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Ask your safety coach anything..."
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          disabled={!isOnline}
                        />
                        <Button 
                          onClick={handleSendMessage}
                          disabled={!newMessage.trim() || !isOnline}
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Quick Actions */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-purple-500" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setNewMessage("I need help with safety")}
                    >
                      <Shield className="h-4 w-4 mr-2" />
                      Safety Help
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setNewMessage("I'm scared")}
                    >
                      <Heart className="h-4 w-4 mr-2" />
                      I'm Scared
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setNewMessage("Teach me something")}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Learn Something
                    </Button>
                    <Button 
                      className="w-full justify-start" 
                      variant="outline"
                      onClick={() => setNewMessage("Emergency help")}
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Emergency
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="topics" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {safetyTopics.map((topic) => (
                <motion.div key={topic.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${topic.bgColor}`}>
                          <topic.icon className={`h-6 w-6 ${topic.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{topic.title}</CardTitle>
                          <CardDescription>{topic.description}</CardDescription>
                        </div>
                        {topic.completed && (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Difficulty:</span>
                          <Badge className={getDifficultyColor(topic.difficulty)}>
                            {topic.difficulty}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Status:</span>
                          <Badge className={topic.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                            {topic.completed ? 'Completed' : 'In Progress'}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant={topic.completed ? "outline" : "default"}>
                        {topic.completed ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Review
                          </>
                        ) : (
                          <>
                            <BookOpen className="h-4 w-4 mr-2" />
                            Start Learning
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-blue-500" />
                      Learning Progress
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600">
                          {Math.round((coachStats.completedTopics / coachStats.safetyTopics) * 100)}%
                        </div>
                        <p className="text-sm text-gray-600">Topics Completed</p>
                        <Progress value={(coachStats.completedTopics / coachStats.safetyTopics) * 100} className="h-2 mt-2" />
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">Sessions:</span>
                          <span className="font-semibold ml-1">{coachStats.totalSessions}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Messages:</span>
                          <span className="font-semibold ml-1">{coachStats.totalMessages}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Rating:</span>
                          <span className="font-semibold ml-1">{coachStats.averageRating}/5</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Emergencies:</span>
                          <span className="font-semibold ml-1">{coachStats.emergencyAssistance}</span>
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
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <Trophy className="h-5 w-5 text-yellow-500" />
                        <div>
                          <h4 className="font-semibold">Safety Learner</h4>
                          <p className="text-sm text-gray-600">Completed 3 safety topics</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <Star className="h-5 w-5 text-blue-500" />
                        <div>
                          <h4 className="font-semibold">Active Chatter</h4>
                          <p className="text-sm text-gray-600">Sent 50+ messages</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 border rounded-lg">
                        <Heart className="h-5 w-5 text-pink-500" />
                        <div>
                          <h4 className="font-semibold">Helper</h4>
                          <p className="text-sm text-gray-600">Asked for help when needed</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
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
                      Coach Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Auto-Response</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Learning Mode</span>
                      <Button variant="outline" size="sm">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Active
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Alerts</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Voice Messages</span>
                      <Button variant="outline" size="sm">
                        <MicIcon className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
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
                      <span className="text-sm">Parent Notifications</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Contacts</span>
                      <Button variant="outline" size="sm">
                        <Phone className="h-4 w-4 mr-2" />
                        Configured
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Privacy Mode</span>
                      <Button variant="outline" size="sm">
                        <Lock className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Data Collection</span>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Limited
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

export default ChildSafetyAICoach;
