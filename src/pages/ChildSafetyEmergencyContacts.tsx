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
  Send, Smile, Frown, ThumbsUp, ThumbsDown, Download, Share2,
  RefreshCw, Filter, Search, Calendar as CalendarIcon,
  Monitor, Smartphone as SmartphoneIcon, Tablet, Laptop, Tv,
  PauseCircle, PlayCircle as PlayCircleIcon, StopCircle, RotateCcw as RotateCcwIcon,
  GraduationCap, PenTool, Calculator, Globe, Microscope, Palette, Music,
  TreePine, Sun, Cloud, Wind, Droplets, Thermometer, Compass, Map,
  Moon, Bed, Pillow, Zzz, Activity as ActivityIcon, Heart as HeartIcon,
  PhoneCall, Mail, MessageCircle, UserPlus, UserMinus, Edit3, Trash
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

// Mock data for emergency contacts
const emergencyContacts = {
  primary: [
    {
      id: 1,
      name: "Mom",
      relationship: "Parent",
      phone: "+1 (555) 123-4567",
      email: "mom@family.com",
      isPrimary: true,
      isAvailable: true,
      lastContacted: "2 hours ago",
      avatar: "👩",
      priority: "high"
    },
    {
      id: 2,
      name: "Dad",
      relationship: "Parent",
      phone: "+1 (555) 123-4568",
      email: "dad@family.com",
      isPrimary: true,
      isAvailable: true,
      lastContacted: "1 hour ago",
      avatar: "👨",
      priority: "high"
    },
    {
      id: 3,
      name: "Grandma",
      relationship: "Grandparent",
      phone: "+1 (555) 123-4569",
      email: "grandma@family.com",
      isPrimary: true,
      isAvailable: false,
      lastContacted: "Yesterday",
      avatar: "👵",
      priority: "high"
    }
  ],
  emergency: [
    {
      id: 4,
      name: "Emergency Services",
      relationship: "Emergency",
      phone: "911",
      email: null,
      isPrimary: false,
      isAvailable: true,
      lastContacted: "Never",
      avatar: "🚨",
      priority: "critical"
    },
    {
      id: 5,
      name: "Poison Control",
      relationship: "Emergency",
      phone: "1-800-222-1222",
      email: null,
      isPrimary: false,
      isAvailable: true,
      lastContacted: "Never",
      avatar: "☠️",
      priority: "critical"
    },
    {
      id: 6,
      name: "Child Safety Hotline",
      relationship: "Emergency",
      phone: "1-800-4-A-CHILD",
      email: null,
      isPrimary: false,
      isAvailable: true,
      lastContacted: "Never",
      avatar: "🛡️",
      priority: "critical"
    }
  ],
  trusted: [
    {
      id: 7,
      name: "Aunt Sarah",
      relationship: "Family",
      phone: "+1 (555) 123-4570",
      email: "sarah@family.com",
      isPrimary: false,
      isAvailable: true,
      lastContacted: "3 days ago",
      avatar: "👩",
      priority: "medium"
    },
    {
      id: 8,
      name: "Teacher Ms. Johnson",
      relationship: "School",
      phone: "+1 (555) 123-4571",
      email: "johnson@school.edu",
      isPrimary: false,
      isAvailable: true,
      lastContacted: "1 week ago",
      avatar: "👩‍🏫",
      priority: "medium"
    },
    {
      id: 9,
      name: "Neighbor Mr. Smith",
      relationship: "Neighbor",
      phone: "+1 (555) 123-4572",
      email: "smith@neighbor.com",
      isPrimary: false,
      isAvailable: false,
      lastContacted: "2 weeks ago",
      avatar: "👨",
      priority: "low"
    }
  ]
};

const emergencyProcedures = [
  {
    id: 1,
    title: "Medical Emergency",
    description: "Call 911 immediately, then contact parents",
    steps: [
      "Stay calm and assess the situation",
      "Call 911 if serious injury or illness",
      "Contact primary emergency contacts",
      "Follow first aid procedures if trained",
      "Stay with the child until help arrives"
    ],
    icon: Heart,
    color: "text-red-500",
    bgColor: "bg-red-50"
  },
  {
    id: 2,
    title: "Missing Child",
    description: "Immediate search and contact authorities",
    steps: [
      "Search immediate area thoroughly",
      "Contact parents immediately",
      "Call 911 if child is missing",
      "Check last known locations",
      "Notify school and neighbors"
    ],
    icon: User,
    color: "text-orange-500",
    bgColor: "bg-orange-50"
  },
  {
    id: 3,
    title: "Stranger Danger",
    description: "Ensure child safety and report incident",
    steps: [
      "Remove child from situation immediately",
      "Contact parents right away",
      "Call 911 if necessary",
      "Document the incident",
      "Report to authorities"
    ],
    icon: Shield,
    color: "text-purple-500",
    bgColor: "bg-purple-50"
  },
  {
    id: 4,
    title: "Accident at Home",
    description: "Assess injury and contact appropriate help",
    steps: [
      "Ensure immediate safety",
      "Assess injury severity",
      "Call 911 for serious injuries",
      "Contact parents",
      "Administer first aid if trained"
    ],
    icon: Home,
    color: "text-blue-500",
    bgColor: "bg-blue-50"
  }
];

const ChildSafetyEmergencyContacts = () => {
  const [activeTab, setActiveTab] = useState("contacts");
  const [selectedContact, setSelectedContact] = useState(null);
  const [isCalling, setIsCalling] = useState(false);

  const handleCall = (contact: any) => {
    setIsCalling(true);
    // Simulate calling
    setTimeout(() => {
      setIsCalling(false);
      // In a real app, this would initiate a phone call
      console.log(`Calling ${contact.name} at ${contact.phone}`);
    }, 2000);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'medium': return 'text-blue-600 bg-blue-100';
      case 'low': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getAvailabilityColor = (isAvailable: boolean) => {
    return isAvailable ? 'text-green-600' : 'text-gray-400';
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
                  <Shield className="h-4 w-4 mr-2" /> Child Safety Emergency Contacts
                </div>
                <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                  <PhoneCall className="h-8 w-8 text-red-500" />
                  Emergency Contacts
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  Quick access to emergency contacts, trusted adults, and safety procedures 
                  to ensure your child's safety in any situation.
                </p>
              </div>
              
              <div className="flex flex-col items-end space-y-4">
                <div className="text-right">
                  <div className="text-2xl font-bold text-red-600">911</div>
                  <p className="text-sm text-muted-foreground">Emergency Services</p>
                </div>
                
                <Button 
                  onClick={() => handleCall({ name: "Emergency Services", phone: "911" })}
                  variant="destructive"
                  size="lg"
                  disabled={isCalling}
                >
                  {isCalling ? (
                    <>
                      <PhoneCall className="h-4 w-4 mr-2 animate-pulse" />
                      Calling...
                    </>
                  ) : (
                    <>
                      <PhoneCall className="h-4 w-4 mr-2" />
                      Call 911
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Primary Contacts</CardTitle>
                <Users className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{emergencyContacts.primary.length}</div>
                <p className="text-xs text-muted-foreground">
                  immediate family
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Emergency Services</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{emergencyContacts.emergency.length}</div>
                <p className="text-xs text-muted-foreground">
                  critical contacts
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Trusted Adults</CardTitle>
                <Shield className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{emergencyContacts.trusted.length}</div>
                <p className="text-xs text-muted-foreground">
                  trusted contacts
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Available Now</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {[...emergencyContacts.primary, ...emergencyContacts.trusted].filter(c => c.isAvailable).length}
                </div>
                <p className="text-xs text-muted-foreground">
                  contacts available
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
            <TabsTrigger value="procedures">Emergency Procedures</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="contacts" className="space-y-6">
            <motion.div 
              className="space-y-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {/* Primary Contacts */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      Primary Contacts
                    </CardTitle>
                    <CardDescription>
                      Immediate family and primary caregivers
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {emergencyContacts.primary.map((contact) => (
                        <Card key={contact.id} className="hover:shadow-lg transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="text-2xl">{contact.avatar}</div>
                              <div className="flex-1">
                                <h3 className="font-semibold">{contact.name}</h3>
                                <p className="text-sm text-gray-600">{contact.relationship}</p>
                              </div>
                              <Badge className={getPriorityColor(contact.priority)}>
                                {contact.priority}
                              </Badge>
                            </div>
                            
                            <div className="space-y-2 mb-3">
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-gray-500" />
                                <span className="text-sm">{contact.phone}</span>
                              </div>
                              {contact.email && (
                                <div className="flex items-center gap-2">
                                  <Mail className="h-4 w-4 text-gray-500" />
                                  <span className="text-sm">{contact.email}</span>
                                </div>
                              )}
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-gray-500" />
                                <span className={`text-sm ${getAvailabilityColor(contact.isAvailable)}`}>
                                  {contact.isAvailable ? 'Available' : 'Unavailable'}
                                </span>
                              </div>
                            </div>
                            
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                className="flex-1"
                                onClick={() => handleCall(contact)}
                                disabled={isCalling}
                              >
                                <PhoneCall className="h-4 w-4 mr-2" />
                                Call
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Emergency Services */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      Emergency Services
                    </CardTitle>
                    <CardDescription>
                      Critical emergency contacts for immediate help
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {emergencyContacts.emergency.map((contact) => (
                        <Card key={contact.id} className="hover:shadow-lg transition-shadow border-red-200">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="text-2xl">{contact.avatar}</div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-red-700">{contact.name}</h3>
                                <p className="text-sm text-gray-600">{contact.relationship}</p>
                              </div>
                              <Badge className="bg-red-100 text-red-800">
                                Critical
                              </Badge>
                            </div>
                            
                            <div className="space-y-2 mb-3">
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-red-500" />
                                <span className="text-sm font-semibold text-red-700">{contact.phone}</span>
                              </div>
                            </div>
                            
                            <Button 
                              size="sm" 
                              className="w-full bg-red-600 hover:bg-red-700"
                              onClick={() => handleCall(contact)}
                              disabled={isCalling}
                            >
                              <PhoneCall className="h-4 w-4 mr-2" />
                              Call Now
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Trusted Contacts */}
              <motion.div variants={itemVariants}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-green-500" />
                      Trusted Adults
                    </CardTitle>
                    <CardDescription>
                      Extended family, teachers, and trusted neighbors
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {emergencyContacts.trusted.map((contact) => (
                        <Card key={contact.id} className="hover:shadow-lg transition-shadow">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="text-2xl">{contact.avatar}</div>
                              <div className="flex-1">
                                <h3 className="font-semibold">{contact.name}</h3>
                                <p className="text-sm text-gray-600">{contact.relationship}</p>
                              </div>
                              <Badge className={getPriorityColor(contact.priority)}>
                                {contact.priority}
                              </Badge>
                            </div>
                            
                            <div className="space-y-2 mb-3">
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-gray-500" />
                                <span className="text-sm">{contact.phone}</span>
                              </div>
                              {contact.email && (
                                <div className="flex items-center gap-2">
                                  <Mail className="h-4 w-4 text-gray-500" />
                                  <span className="text-sm">{contact.email}</span>
                                </div>
                              )}
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-gray-500" />
                                <span className="text-sm">Last: {contact.lastContacted}</span>
                              </div>
                            </div>
                            
                            <div className="flex gap-2">
                              <Button 
                                size="sm" 
                                className="flex-1"
                                onClick={() => handleCall(contact)}
                                disabled={isCalling}
                              >
                                <PhoneCall className="h-4 w-4 mr-2" />
                                Call
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </TabsContent>

          <TabsContent value="procedures" className="space-y-6">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              {emergencyProcedures.map((procedure) => (
                <motion.div key={procedure.id} variants={itemVariants}>
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-lg ${procedure.bgColor}`}>
                          <procedure.icon className={`h-6 w-6 ${procedure.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{procedure.title}</CardTitle>
                          <CardDescription>{procedure.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <h4 className="font-semibold text-sm">Emergency Steps:</h4>
                        <ol className="space-y-2">
                          {procedure.steps.map((step, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <span className="flex-shrink-0 w-5 h-5 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs font-semibold">
                                {index + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" variant="outline">
                        <FileText className="h-4 w-4 mr-2" />
                        View Full Procedure
                      </Button>
                    </CardFooter>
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
                      Contact Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Auto-dial Emergency</span>
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Location Sharing</span>
                      <Button variant="outline" size="sm">
                        <MapPin className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Voice Commands</span>
                      <Button variant="outline" size="sm">
                        <Mic className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Alerts</span>
                      <Button variant="outline" size="sm">
                        <Bell className="h-4 w-4 mr-2" />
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
                      <span className="text-sm">Emergency Mode</span>
                      <Button variant="outline" size="sm">
                        <AlertTriangle className="h-4 w-4 mr-2" />
                        Active
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Quick Access</span>
                      <Button variant="outline" size="sm">
                        <Zap className="h-4 w-4 mr-2" />
                        Enabled
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Backup Contacts</span>
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-2" />
                        Configured
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Emergency Procedures</span>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        Updated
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

export default ChildSafetyEmergencyContacts;
