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
  FileText as FileTextIcon, CheckSquare, AlertCircle, Info,
  Flag, AlertTriangle as AlertTriangleIcon2, FilePlus, Upload, Download as DownloadIcon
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
import { Textarea } from "@/components/ui/textarea";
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

// Mock data for incident reporting
const incidentTypes = [
  { id: "injury", name: "Injury", icon: Heart, color: "text-red-500", bgColor: "bg-red-50" },
  { id: "bullying", name: "Bullying", icon: Users, color: "text-orange-500", bgColor: "bg-orange-50" },
  { id: "stranger", name: "Stranger Danger", icon: User, color: "text-purple-500", bgColor: "bg-purple-50" },
  { id: "accident", name: "Accident", icon: AlertTriangle, color: "text-yellow-500", bgColor: "bg-yellow-50" },
  { id: "online", name: "Online Safety", icon: Monitor, color: "text-blue-500", bgColor: "bg-blue-50" },
  { id: "other", name: "Other", icon: Flag, color: "text-gray-500", bgColor: "bg-gray-50" }
];

const severityLevels = [
  { id: "low", name: "Low", color: "text-green-600 bg-green-100" },
  { id: "medium", name: "Medium", color: "text-yellow-600 bg-yellow-100" },
  { id: "high", name: "High", color: "text-orange-600 bg-orange-100" },
  { id: "critical", name: "Critical", color: "text-red-600 bg-red-100" }
];

const recentIncidents = [
  {
    id: 1,
    type: "injury",
    title: "Minor fall on playground",
    description: "Child fell while playing on the monkey bars, minor scrapes on knees",
    severity: "low",
    date: "2024-01-15",
    time: "2:30 PM",
    location: "School Playground",
    reporter: "Ms. Johnson",
    status: "resolved",
    child: "Emma (Age 7)"
  },
  {
    id: 2,
    type: "bullying",
    title: "Name calling incident",
    description: "Another child was calling names during lunch break",
    severity: "medium",
    date: "2024-01-14",
    time: "12:15 PM",
    location: "School Cafeteria",
    reporter: "Lunch Monitor",
    status: "investigating",
    child: "Alex (Age 9)"
  },
  {
    id: 3,
    type: "stranger",
    title: "Unknown person near school",
    description: "Suspicious person observed near school entrance",
    severity: "high",
    date: "2024-01-13",
    time: "3:45 PM",
    location: "School Entrance",
    reporter: "Security Guard",
    status: "resolved",
    child: "Multiple"
  }
];

const ChildSafetyIncidentReporting = () => {
  const [activeTab, setActiveTab] = useState("report");
  const [isReporting, setIsReporting] = useState(false);
  const [formData, setFormData] = useState({
    type: "",
    severity: "",
    title: "",
    description: "",
    location: "",
    child: "",
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5)
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsReporting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsReporting(false);
      // Reset form
      setFormData({
        type: "",
        severity: "",
        title: "",
        description: "",
        location: "",
        child: "",
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5)
      });
      // Show success message
      alert("Incident report submitted successfully!");
    }, 2000);
  };

  const getSeverityColor = (severity: string) => {
    const level = severityLevels.find(l => l.id === severity);
    return level ? level.color : 'text-gray-600 bg-gray-100';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'investigating': return 'text-yellow-600 bg-yellow-100';
      case 'pending': return 'text-blue-600 bg-blue-100';
      case 'urgent': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    const incidentType = incidentTypes.find(t => t.id === type);
    return incidentType ? incidentType.icon : Flag;
  };

  const getTypeColor = (type: string) => {
    const incidentType = incidentTypes.find(t => t.id === type);
    return incidentType ? incidentType.color : 'text-gray-500';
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Incident Reporting
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <Flag className="h-8 w-8 text-red-500" />
                  Incident Reporting
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Report safety incidents, concerns, and observations to ensure 
                  your child's safety and well-being. All reports are confidential and handled with care.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-red-600">24/7</div>
                  <p className="text-sm text-muted-foreground">Emergency Reporting</p>
                </div>
                
                <Button 
                  onClick={() => setActiveTab("report")}
                  variant="destructive"
                  size="lg"
                >
                  <FilePlus className="h-4 w-4 mr-2" />
                  Report Incident
                </Button>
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
                <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
                <FileText className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{recentIncidents.length}</div>
                <p className="text-xs text-muted-foreground">
                  incidents reported
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolved</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {recentIncidents.filter(incident => incident.status === 'resolved').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  cases closed
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Under Investigation</CardTitle>
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {recentIncidents.filter(incident => incident.status === 'investigating').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  active cases
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">High Priority</CardTitle>
                <AlertCircle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {recentIncidents.filter(incident => incident.severity === 'high' || incident.severity === 'critical').length}
                </div>
                <p className="text-xs text-muted-foreground">
                  urgent cases
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="report">Report Incident</TabsTrigger>
            <TabsTrigger value="history">Incident History</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="report" className="space-y-6">
            <motion.div 
              className="max-w-4xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FilePlus className="h-5 w-5 text-blue-500" />
                    Report a Safety Incident
                  </CardTitle>
                  <CardDescription>
                    Please provide as much detail as possible to help us address the situation effectively.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="type" className="text-sm font-medium">Incident Type</Label>
                        <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select incident type" />
                          </SelectTrigger>
                          <SelectContent>
                            {incidentTypes.map((type) => (
                              <SelectItem key={type.id} value={type.id}>
                                <div className="flex items-center gap-2">
                                  <type.icon className={`h-4 w-4 ${type.color}`} />
                                  {type.name}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="severity" className="text-sm font-medium">Severity Level</Label>
                        <Select value={formData.severity} onValueChange={(value) => handleInputChange('severity', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select severity level" />
                          </SelectTrigger>
                          <SelectContent>
                            {severityLevels.map((level) => (
                              <SelectItem key={level.id} value={level.id}>
                                <div className="flex items-center gap-2">
                                  <div className={`w-3 h-3 rounded-full ${level.color.split(' ')[1]}`}></div>
                                  {level.name}
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="title" className="text-sm font-medium">Incident Title</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        placeholder="Brief description of the incident"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="description" className="text-sm font-medium">Detailed Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="Please provide a detailed description of what happened, when, where, and who was involved..."
                        rows={4}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <Label htmlFor="location" className="text-sm font-medium">Location</Label>
                        <Input
                          id="location"
                          value={formData.location}
                          onChange={(e) => handleInputChange('location', e.target.value)}
                          placeholder="Where did this happen?"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="child" className="text-sm font-medium">Child Involved</Label>
                        <Input
                          id="child"
                          value={formData.child}
                          onChange={(e) => handleInputChange('child', e.target.value)}
                          placeholder="Child's name and age"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="date" className="text-sm font-medium">Date</Label>
                        <Input
                          id="date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => handleInputChange('date', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="urgent" />
                      <Label htmlFor="urgent" className="text-sm font-medium">
                        This is an urgent incident requiring immediate attention
                      </Label>
                    </div>

                    <div className="flex gap-4">
                      <Button 
                        type="submit" 
                        className="flex-1"
                        disabled={isReporting}
                      >
                        {isReporting ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Submitting Report...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Submit Report
                          </>
                        )}
                      </Button>
                      <Button type="button" variant="outline">
                        <DownloadIcon className="h-4 w-4 mr-2" />
                        Save Draft
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {recentIncidents.map((incident) => {
                const TypeIcon = getTypeIcon(incident.type);
                return (
                  <motion.div key={incident.id} variants={itemVariants}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-lg ${incidentTypes.find(t => t.id === incident.type)?.bgColor || 'bg-gray-50'}`}>
                            <TypeIcon className={`h-6 w-6 ${getTypeColor(incident.type)}`} />
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="font-semibold text-lg">{incident.title}</h3>
                                <p className="text-sm text-gray-600">{incident.description}</p>
                              </div>
                              <div className="flex gap-2">
                                <Badge className={getSeverityColor(incident.severity)}>
                                  {incident.severity}
                                </Badge>
                                <Badge className={getStatusColor(incident.status)}>
                                  {incident.status}
                                </Badge>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                              <div>
                                <span className="font-medium">Location:</span> {incident.location}
                              </div>
                              <div>
                                <span className="font-medium">Child:</span> {incident.child}
                              </div>
                              <div>
                                <span className="font-medium">Date:</span> {incident.date}
                              </div>
                              <div>
                                <span className="font-medium">Reporter:</span> {incident.reporter}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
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
                      Incident Types
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {incidentTypes.map((type) => {
                        const count = recentIncidents.filter(incident => incident.type === type.id).length;
                        return (
                          <div key={type.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <type.icon className={`h-4 w-4 ${type.color}`} />
                              <span className="text-sm">{type.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold">{count}</span>
                              <div className="w-20 bg-gray-200 rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${type.bgColor.replace('bg-', 'bg-').replace('-50', '-500')}`}
                                  style={{ width: `${(count / recentIncidents.length) * 100}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-green-500" />
                      Resolution Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-2">
                          {Math.round((recentIncidents.filter(i => i.status === 'resolved').length / recentIncidents.length) * 100)}%
                        </div>
                        <p className="text-sm text-gray-600">Incidents Resolved</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Resolved</span>
                          <span>{recentIncidents.filter(i => i.status === 'resolved').length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Investigating</span>
                          <span>{recentIncidents.filter(i => i.status === 'investigating').length}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Pending</span>
                          <span>{recentIncidents.filter(i => i.status === 'pending').length}</span>
                        </div>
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

export default ChildSafetyIncidentReporting;
