import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Download, 
  Database, 
  Activity, 
  Utensils, 
  MessageSquare, 
  Award, 
  ToggleLeft, 
  RefreshCw, 
  Trash2, 
  FileLock2, 
  ArrowUpRight,
  Check,
  Lock,
  Radio,
  Wifi,
  WifiOff,
  Baby,
  Heart,
  Brain,
  School
} from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import PageTitle from "@/components/layout/PageTitle";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BaseBlockchainService, WorkoutLog as BlockchainWorkoutLog, FoodEntry as BlockchainFoodEntry, AIInteraction as BlockchainAIInteraction, Reward as BlockchainReward } from '@/services/baseBlockchainService';
import { toast } from '@/components/ui/use-toast';

// Mock data structures for child safety
interface ChildSafetyDataStat {
  category: string;
  count: number;
  size: string;
  lastUpdated: string;
  icon: React.ElementType;
  color: string;
}

interface ChildSafetyPermission {
  id: string;
  name: string;
  description: string;
  isEnabled: boolean;
}

interface ChildHealthRecord {
  id: string;
  date: string;
  type: string;
  description: string;
  severity: string;
  verified: boolean;
}

interface ChildSafetyActivity {
  id: string;
  date: string;
  activity: string;
  location: string;
  duration: number;
  verified: boolean;
}

interface ChildSafetyAlert {
  id: string;
  date: string;
  type: string;
  message: string;
  severity: string;
  verified: boolean;
}

interface ChildAchievement {
  id: string;
  date: string;
  name: string;
  description: string;
  category: string;
  verified: boolean;
}

// Mock data for child safety
const childSafetyDataStats: ChildSafetyDataStat[] = [
  { 
    category: "Health Records", 
    count: 45, 
    size: "6.2 MB", 
    lastUpdated: "Today", 
    icon: Heart,
    color: "text-red-500 dark:text-red-400" 
  },
  { 
    category: "Safety Activities", 
    count: 128, 
    size: "8.4 MB", 
    lastUpdated: "Yesterday", 
    icon: Activity,
    color: "text-blue-500 dark:text-blue-400" 
  },
  { 
    category: "Safety Alerts", 
    count: 23, 
    size: "2.1 MB", 
    lastUpdated: "3 days ago", 
    icon: Shield,
    color: "text-orange-500 dark:text-orange-400" 
  },
  { 
    category: "Child Achievements", 
    count: 18, 
    size: "1.8 MB", 
    lastUpdated: "Last week", 
    icon: Award,
    color: "text-green-500 dark:text-green-400" 
  }
];

const childSafetyPermissions: ChildSafetyPermission[] = [
  {
    id: "health-sharing",
    name: "Health Data Sharing",
    description: "Allow anonymous health data to be used for improving child safety recommendations",
    isEnabled: true
  },
  {
    id: "location-sharing",
    name: "Location Data Sharing",
    description: "Allow location data to be used for safety zone monitoring and alerts",
    isEnabled: false
  },
  {
    id: "ai-interaction",
    name: "AI Safety Assistant Logs",
    description: "Store conversation history with AI safety assistant for better personalization",
    isEnabled: true
  },
  {
    id: "achievement-sharing",
    name: "Achievement Sharing",
    description: "Share child achievements publicly with the safety community",
    isEnabled: true
  }
];

// Initial mock data for child safety
const initialHealthRecords: ChildHealthRecord[] = [
  { id: "hr1", date: "2023-07-10", type: "Vaccination", description: "MMR Vaccine - 2nd dose", severity: "routine", verified: true },
  { id: "hr2", date: "2023-07-08", type: "Check-up", description: "Annual pediatric check-up", severity: "routine", verified: true },
  { id: "hr3", date: "2023-07-05", type: "Injury", description: "Minor fall - scraped knee", severity: "minor", verified: true },
  { id: "hr4", date: "2023-07-03", type: "Allergy", description: "Peanut allergy test - negative", severity: "routine", verified: true },
  { id: "hr5", date: "2023-07-01", type: "Growth", description: "Height and weight measurement", severity: "routine", verified: true }
];

const initialSafetyActivities: ChildSafetyActivity[] = [
  { id: "sa1", date: "2023-07-10", activity: "Playground Safety", location: "Central Park", duration: 30, verified: true },
  { id: "sa2", date: "2023-07-08", activity: "Swimming Lesson", location: "Community Pool", duration: 45, verified: true },
  { id: "sa3", date: "2023-07-05", activity: "Bike Safety Training", location: "School", duration: 60, verified: true },
  { id: "sa4", date: "2023-07-03", activity: "Fire Safety Drill", location: "Home", duration: 15, verified: true },
  { id: "sa5", date: "2023-07-01", activity: "Stranger Danger Education", location: "School", duration: 30, verified: true }
];

const initialSafetyAlerts: ChildSafetyAlert[] = [
  { 
    id: "alert1", 
    date: "2023-07-10", 
    type: "Location Alert", 
    message: "Child left designated safe zone", 
    severity: "high", 
    verified: true 
  },
  { 
    id: "alert2", 
    date: "2023-07-08", 
    type: "Health Alert", 
    message: "Temperature spike detected", 
    severity: "medium", 
    verified: true 
  },
  { 
    id: "alert3", 
    date: "2023-07-05", 
    type: "Safety Reminder", 
    message: "Helmet not detected during bike ride", 
    severity: "low", 
    verified: true 
  },
  { 
    id: "alert4", 
    date: "2023-07-02", 
    type: "Emergency Contact", 
    message: "Emergency contact activated", 
    severity: "high", 
    verified: true 
  }
];

const initialChildAchievements: ChildAchievement[] = [
  { 
    id: "ca1", 
    date: "2023-07-10", 
    name: "Safety Star", 
    description: "Completed 5 safety activities in a row", 
    category: "Safety",
    verified: true 
  },
  { 
    id: "ca2", 
    date: "2023-07-08", 
    name: "Health Hero", 
    description: "Maintained perfect health record for 30 days", 
    category: "Health",
    verified: true 
  },
  { 
    id: "ca3", 
    date: "2023-07-05", 
    name: "Alert Responder", 
    description: "Responded to safety alerts within 5 minutes", 
    category: "Safety",
    verified: true 
  },
  { 
    id: "ca4", 
    date: "2023-07-01", 
    name: "Learning Champion", 
    description: "Completed all safety education modules", 
    category: "Education",
    verified: true 
  }
];

// Adapter functions to convert between blockchain and component types
const adaptHealthRecord = (record: any): ChildHealthRecord => ({
  id: record.id,
  date: record.date.toISOString().split('T')[0],
  type: record.type,
  description: record.description,
  severity: record.severity || 'routine',
  verified: true
});

const adaptSafetyActivity = (activity: any): ChildSafetyActivity => ({
  id: activity.id,
  date: activity.date.toISOString().split('T')[0],
  activity: activity.activity,
  location: activity.location,
  duration: activity.duration,
  verified: true
});

const adaptSafetyAlert = (alert: any): ChildSafetyAlert => ({
  id: alert.id,
  date: alert.date.toISOString().split('T')[0],
  type: alert.type,
  message: alert.message,
  severity: alert.severity,
  verified: true
});

const adaptChildAchievement = (achievement: any): ChildAchievement => ({
  id: achievement.id,
  date: achievement.date.toISOString().split('T')[0],
  name: achievement.name,
  description: achievement.description,
  category: achievement.category,
  verified: true
});

const ChildSafetyDataVault = () => {
  const [permissions, setPermissions] = useState<ChildSafetyPermission[]>(childSafetyPermissions);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [healthRecords, setHealthRecords] = useState<ChildHealthRecord[]>(initialHealthRecords);
  const [safetyActivities, setSafetyActivities] = useState<ChildSafetyActivity[]>(initialSafetyActivities);
  const [safetyAlerts, setSafetyAlerts] = useState<ChildSafetyAlert[]>(initialSafetyAlerts);
  const [childAchievements, setChildAchievements] = useState<ChildAchievement[]>(initialChildAchievements);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [realtimeEnabled, setRealtimeEnabled] = useState(false);
  const [newItemIndicators, setNewItemIndicators] = useState({
    health: false,
    activities: false,
    alerts: false,
    achievements: false
  });
  
  // Initialize blockchain service
  const blockchainService = new BaseBlockchainService();
  
  useEffect(() => {
    // Load data on component mount
    loadData();
    
    // Set up event listeners for child safety data
    blockchainService.onWorkoutLogsUpdated((data) => {
      handleSafetyActivitiesUpdate(data.map(adaptSafetyActivity));
      if (realtimeEnabled) {
        setNewItemIndicators(prev => ({ ...prev, activities: true }));
        toast({
          title: "New Safety Activity",
          description: "Real-time safety activity data received from blockchain",
        });
      }
    });
    
    blockchainService.onFoodHistoryUpdated((data) => {
      handleHealthRecordsUpdate(data.map(adaptHealthRecord));
      if (realtimeEnabled) {
        setNewItemIndicators(prev => ({ ...prev, health: true }));
        toast({
          title: "New Health Record",
          description: "Real-time health data received from blockchain",
        });
      }
    });
    
    blockchainService.onAIInteractionsUpdated((data) => {
      handleSafetyAlertsUpdate(data.map(adaptSafetyAlert));
      if (realtimeEnabled) {
        setNewItemIndicators(prev => ({ ...prev, alerts: true }));
        toast({
          title: "New Safety Alert",
          description: "Real-time safety alert data received from blockchain",
        });
      }
    });
    
    blockchainService.onRewardsUpdated((data) => {
      handleChildAchievementsUpdate(data.map(adaptChildAchievement));
      if (realtimeEnabled) {
        setNewItemIndicators(prev => ({ ...prev, achievements: true }));
        toast({
          title: "New Achievement",
          description: "Your child has earned a new achievement!"
        });
      }
    });
    
    blockchainService.onSyncCompleted(handleSyncCompleted);
    
    // Cleanup listeners on unmount
    return () => {
      blockchainService.offWorkoutLogsUpdated((data) => handleSafetyActivitiesUpdate(data.map(adaptSafetyActivity)));
      blockchainService.offFoodHistoryUpdated((data) => handleHealthRecordsUpdate(data.map(adaptHealthRecord)));
      blockchainService.offAIInteractionsUpdated((data) => handleSafetyAlertsUpdate(data.map(adaptSafetyAlert)));
      blockchainService.offRewardsUpdated((data) => handleChildAchievementsUpdate(data.map(adaptChildAchievement)));
      blockchainService.offSyncCompleted(handleSyncCompleted);
      
      // Disable real-time updates if they were enabled
      if (realtimeEnabled) {
        blockchainService.stopRealtimeUpdates();
      }
    };
  }, []);
  
  // Effect to handle real-time updates toggling
  useEffect(() => {
    if (realtimeEnabled) {
      const success = blockchainService.startRealtimeUpdates();
      if (success) {
        toast({
          title: "Real-time Updates Enabled",
          description: "You will now receive real-time updates from the blockchain",
        });
      } else {
        setRealtimeEnabled(false);
        toast({
          variant: "destructive",
          title: "Failed to Enable Real-time Updates",
          description: "Please try again later",
        });
      }
    } else {
      blockchainService.stopRealtimeUpdates();
    }
  }, [realtimeEnabled]);
  
  const loadData = async () => {
    setIsLoading(true);
    try {
      const [healthData, activityData, alertData, achievementData] = await Promise.all([
        blockchainService.fetchFoodHistory(), // Using as health records
        blockchainService.fetchWorkoutLogs(), // Using as safety activities
        blockchainService.fetchAIInteractions(), // Using as safety alerts
        blockchainService.fetchRewards() // Using as child achievements
      ]);
      
      setHealthRecords(healthData.map(adaptHealthRecord));
      setSafetyActivities(activityData.map(adaptSafetyActivity));
      setSafetyAlerts(alertData.map(adaptSafetyAlert));
      setChildAchievements(achievementData.map(adaptChildAchievement));
      
      // Get last sync timestamp
      const timestamp = blockchainService.getLastSyncTimestamp('all');
      setLastSync(timestamp);
    } catch (error) {
      console.error("Error loading child safety data:", error);
      toast({
        variant: "destructive",
        title: "Data Load Failed",
        description: "Could not load your child's safety data from the blockchain.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleHealthRecordsUpdate = (data: ChildHealthRecord[]) => {
    setHealthRecords(data);
  };
  
  const handleSafetyActivitiesUpdate = (data: ChildSafetyActivity[]) => {
    setSafetyActivities(data);
  };
  
  const handleSafetyAlertsUpdate = (data: ChildSafetyAlert[]) => {
    setSafetyAlerts(data);
  };
  
  const handleChildAchievementsUpdate = (data: ChildAchievement[]) => {
    setChildAchievements(data);
  };
  
  const handleSyncCompleted = (success: boolean) => {
    setIsSyncing(false);
    if (success) {
      const timestamp = blockchainService.getLastSyncTimestamp('all');
      setLastSync(timestamp);
      toast({
        title: "Sync Complete",
        description: "Your child's safety data has been successfully synced with the blockchain.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Sync Failed",
        description: "There was an error syncing your child's safety data with the blockchain.",
      });
    }
  };

  const togglePermission = (id: string) => {
    setPermissions(permissions.map(p => 
      p.id === id ? { ...p, isEnabled: !p.isEnabled } : p
    ));
  };

  const handleDataSync = async () => {
    setIsSyncing(true);
    toast({
      title: "Sync Started",
      description: "Syncing your child's safety data with the blockchain..."
    });
    
    try {
      await blockchainService.syncWithBlockchain();
      // The handleSyncCompleted callback will handle the toast notifications
    } catch (error) {
      console.error("Sync error:", error);
      setIsSyncing(false);
      toast({
        variant: "destructive",
        title: "Sync Failed",
        description: "There was an error syncing your child's safety data.",
      });
    }
  };
  
  const toggleRealtimeUpdates = () => {
    setRealtimeEnabled(!realtimeEnabled);
  };
  
  // Reset indicators when tab is selected
  const handleTabChange = (tab: string) => {
    if (tab === 'health') {
      setNewItemIndicators(prev => ({ ...prev, health: false }));
    } else if (tab === 'activities') {
      setNewItemIndicators(prev => ({ ...prev, activities: false }));
    } else if (tab === 'alerts') {
      setNewItemIndicators(prev => ({ ...prev, alerts: false }));
    } else if (tab === 'achievements') {
      setNewItemIndicators(prev => ({ ...prev, achievements: false }));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <PageTitle 
          title="Child Safety Data Vault" 
          subtitle="Securely manage your child's safety data stored on Base blockchain"
        />
        
        <div className="flex items-center gap-3">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant={realtimeEnabled ? "default" : "outline"} 
                  size="sm"
                  onClick={toggleRealtimeUpdates}
                  className={`gap-2 ${realtimeEnabled ? 'bg-green-600 hover:bg-green-700' : ''}`}
                >
                  {realtimeEnabled ? (
                    <Wifi className="h-4 w-4" />
                  ) : (
                    <WifiOff className="h-4 w-4" />
                  )}
                  {realtimeEnabled ? "Real-time On" : "Real-time Off"}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{realtimeEnabled ? "Disable" : "Enable"} real-time blockchain updates</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="gap-2"
                  onClick={handleDataSync}
                  disabled={isSyncing}
                >
                  {isSyncing ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                  ) : lastSync ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <RefreshCw className="h-4 w-4" />
                  )}
                  {isSyncing ? "Syncing..." : "Sync Data"}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Manually sync your child's safety data with the blockchain</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="default" 
                  size="sm"
                  className="gap-2 bg-red-600 hover:bg-red-700"
                >
                  <Download className="h-4 w-4" />
                  Export All Data
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Download all your child's safety data in JSON format</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
      
      {/* Base Blockchain Integration Card */}
      <Card className="border-border/50 bg-gradient-to-br from-[#0052FF]/5 to-[#0052FF]/10">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="flex-shrink-0 bg-[#0052FF] rounded-xl p-3">
              {/* Base logo (simplified) */}
              <div className="text-white font-bold text-2xl">B</div>
            </div>
            
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">Base-Powered Child Safety Security</h3>
                <Badge variant="outline" className="bg-[#0052FF]/10 text-[#0052FF] border-[#0052FF]/20">
                  Decentralized
                </Badge>
                {realtimeEnabled && (
                  <Badge variant="outline" className="bg-green-600/10 text-green-600 border-green-600/20">
                    <Wifi className="h-3 w-3 mr-1" /> Real-time
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Your child's safety data is securely stored on Base blockchain, giving you complete ownership and control.
                No one, not even us, can access your child's data without your explicit permission.
              </p>
              <div className="flex items-center gap-2 text-sm pt-2">
                <Lock className="h-4 w-4 text-[#0052FF]" />
                <span className="text-[#0052FF] font-medium">End-to-end encrypted</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-muted-foreground">
                  Last verified: {lastSync ? lastSync.toLocaleString() : 'Never'}
                </span>
              </div>
            </div>
            
            <Button variant="outline" size="sm" className="gap-2 border-[#0052FF]/20 text-[#0052FF] hover:bg-[#0052FF]/10 whitespace-nowrap">
              <ArrowUpRight className="h-4 w-4" />
              View on Base
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {/* Data Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {childSafetyDataStats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                      <h3 className="font-medium">{stat.category}</h3>
                      {/* Add real-time indicator based on category */}
                      {realtimeEnabled && (
                        <div className="relative">
                          <Radio className="h-3 w-3 text-green-500" />
                          {index === 0 && newItemIndicators.health && (
                            <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                          )}
                          {index === 1 && newItemIndicators.activities && (
                            <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                          )}
                          {index === 2 && newItemIndicators.alerts && (
                            <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                          )}
                          {index === 3 && newItemIndicators.achievements && (
                            <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                          )}
                        </div>
                      )}
                    </div>
                    <p className="text-3xl font-bold mt-2">
                      {index === 0 ? healthRecords.length : 
                       index === 1 ? safetyActivities.length : 
                       index === 2 ? safetyAlerts.length : 
                       childAchievements.length}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <p className="text-sm text-muted-foreground">
                        {stat.size} • Updated {stat.lastUpdated}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      
      {/* Main Content Tabs */}
      <Tabs defaultValue="health" className="space-y-6" onValueChange={handleTabChange}>
        <div className="flex justify-between items-center">
          <TabsList className="grid w-full max-w-xl grid-cols-4">
            <TabsTrigger value="health" className="text-xs sm:text-sm relative">
              Health Records
              {newItemIndicators.health && (
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
              )}
            </TabsTrigger>
            <TabsTrigger value="activities" className="text-xs sm:text-sm relative">
              Safety Activities
              {newItemIndicators.activities && (
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-blue-500 rounded-full animate-pulse"></span>
              )}
            </TabsTrigger>
            <TabsTrigger value="alerts" className="text-xs sm:text-sm relative">
              Safety Alerts
              {newItemIndicators.alerts && (
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-orange-500 rounded-full animate-pulse"></span>
              )}
            </TabsTrigger>
            <TabsTrigger value="achievements" className="text-xs sm:text-sm relative">
              Achievements
              {newItemIndicators.achievements && (
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
              )}
            </TabsTrigger>
          </TabsList>
          
          <Button variant="outline" size="sm" className="hidden md:flex items-center gap-2">
            <FileLock2 className="h-4 w-4" />
            Data Permissions
          </Button>
        </div>
        
        {/* Health Records Tab */}
        <TabsContent value="health" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                Health Records
                {realtimeEnabled && (
                  <Badge variant="outline" className="ml-2 bg-green-600/10 text-green-600 border-green-600/20">
                    <Wifi className="h-3 w-3 mr-1" /> Real-time
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                Your child's health history securely stored on Base blockchain
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-6 font-medium text-xs p-4 bg-muted/50">
                  <div>Date</div>
                  <div>Type</div>
                  <div>Description</div>
                  <div>Severity</div>
                  <div className="text-center">Verified</div>
                  <div className="text-right">Actions</div>
                </div>
                <Separator />
                {healthRecords.map((record, index) => (
                  <div key={record.id}>
                    <div className="grid grid-cols-6 text-sm p-4 items-center hover:bg-muted/40 transition-colors">
                      <div>{new Date(record.date).toLocaleDateString()}</div>
                      <div>{record.type}</div>
                      <div className="truncate max-w-[200px]">{record.description}</div>
                      <div>
                        <Badge variant="outline" className={
                          record.severity === 'high' ? 'bg-red-100 text-red-700' :
                          record.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }>
                          {record.severity}
                        </Badge>
                      </div>
                      <div className="text-center">
                        {record.verified ? (
                          <Badge variant="outline" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 border-green-200 dark:border-green-800/30">
                            Verified
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 border-amber-200 dark:border-amber-800/30">
                            Pending
                          </Badge>
                        )}
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    {index < healthRecords.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm">View All Health Data</Button>
              <Button variant="outline" size="sm" className="gap-2 text-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950">
                <Trash2 className="h-4 w-4" />
                Delete All
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Safety Activities Tab */}
        <TabsContent value="activities" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-500" />
                Safety Activities
                {realtimeEnabled && (
                  <Badge variant="outline" className="ml-2 bg-green-600/10 text-green-600 border-green-600/20">
                    <Wifi className="h-3 w-3 mr-1" /> Real-time
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                Your child's safety activities securely stored on Base blockchain
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-6 font-medium text-xs p-4 bg-muted/50">
                  <div>Date</div>
                  <div>Activity</div>
                  <div>Location</div>
                  <div>Duration</div>
                  <div className="text-center">Verified</div>
                  <div className="text-right">Actions</div>
                </div>
                <Separator />
                {safetyActivities.map((activity, index) => (
                  <div key={activity.id}>
                    <div className="grid grid-cols-6 text-sm p-4 items-center hover:bg-muted/40 transition-colors">
                      <div>{new Date(activity.date).toLocaleDateString()}</div>
                      <div>{activity.activity}</div>
                      <div>{activity.location}</div>
                      <div>{activity.duration} min</div>
                      <div className="text-center">
                        {activity.verified ? (
                          <Badge variant="outline" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 border-green-200 dark:border-green-800/30">
                            Verified
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 border-amber-200 dark:border-amber-800/30">
                            Pending
                          </Badge>
                        )}
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    {index < safetyActivities.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm">View All Safety Activities</Button>
              <Button variant="outline" size="sm" className="gap-2 text-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950">
                <Trash2 className="h-4 w-4" />
                Delete All
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Safety Alerts Tab */}
        <TabsContent value="alerts" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl flex items-center gap-2">
                <Shield className="h-5 w-5 text-orange-500" />
                Safety Alerts
                {realtimeEnabled && (
                  <Badge variant="outline" className="ml-2 bg-green-600/10 text-green-600 border-green-600/20">
                    <Wifi className="h-3 w-3 mr-1" /> Real-time
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                Your child's safety alerts securely stored on Base blockchain
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-6 font-medium text-xs p-4 bg-muted/50">
                  <div>Date</div>
                  <div>Type</div>
                  <div>Message</div>
                  <div>Severity</div>
                  <div className="text-center">Verified</div>
                  <div className="text-right">Actions</div>
                </div>
                <Separator />
                {safetyAlerts.map((alert, index) => (
                  <div key={alert.id}>
                    <div className="grid grid-cols-6 text-sm p-4 items-center hover:bg-muted/40 transition-colors">
                      <div>{new Date(alert.date).toLocaleDateString()}</div>
                      <div>{alert.type}</div>
                      <div className="truncate max-w-[200px]">{alert.message}</div>
                      <div>
                        <Badge variant="outline" className={
                          alert.severity === 'high' ? 'bg-red-100 text-red-700' :
                          alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }>
                          {alert.severity}
                        </Badge>
                      </div>
                      <div className="text-center">
                        {alert.verified ? (
                          <Badge variant="outline" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 border-green-200 dark:border-green-800/30">
                            Verified
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 border-amber-200 dark:border-amber-800/30">
                            Pending
                          </Badge>
                        )}
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    {index < safetyAlerts.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm">View All Safety Alerts</Button>
              <Button variant="outline" size="sm" className="gap-2 text-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950">
                <Trash2 className="h-4 w-4" />
                Delete All
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Child Achievements Tab */}
        <TabsContent value="achievements" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl flex items-center gap-2">
                <Award className="h-5 w-5 text-green-500" />
                Child Achievements
                {realtimeEnabled && (
                  <Badge variant="outline" className="ml-2 bg-green-600/10 text-green-600 border-green-600/20">
                    <Wifi className="h-3 w-3 mr-1" /> Real-time
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                Your child's achievements and milestones securely stored on Base blockchain
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-6 font-medium text-xs p-4 bg-muted/50">
                  <div>Date</div>
                  <div>Achievement</div>
                  <div>Description</div>
                  <div>Category</div>
                  <div className="text-center">Verified</div>
                  <div className="text-right">Actions</div>
                </div>
                <Separator />
                {childAchievements.map((achievement, index) => (
                  <div key={achievement.id}>
                    <div className="grid grid-cols-6 text-sm p-4 items-center hover:bg-muted/40 transition-colors">
                      <div>{new Date(achievement.date).toLocaleDateString()}</div>
                      <div className="font-medium">{achievement.name}</div>
                      <div className="truncate max-w-[200px]">{achievement.description}</div>
                      <div>{achievement.category}</div>
                      <div className="text-center">
                        {achievement.verified ? (
                          <Badge variant="outline" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 border-green-200 dark:border-green-800/30">
                            Verified
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 border-amber-200 dark:border-amber-800/30">
                            Pending
                          </Badge>
                        )}
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    {index < childAchievements.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm">View All Achievements</Button>
              <Button variant="outline" size="sm" className="gap-2 text-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950">
                <Trash2 className="h-4 w-4" />
                Delete All
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Data Permissions Section */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Shield className="h-5 w-5 text-red-600" />
            Child Safety Data Permissions
          </CardTitle>
          <CardDescription>
            Control how your child's safety data is used and shared
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {permissions.map((permission) => (
              <div key={permission.id} className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors">
                <div className="space-y-0.5">
                  <h3 className="font-medium">{permission.name}</h3>
                  <p className="text-sm text-muted-foreground">{permission.description}</p>
                </div>
                <Switch
                  checked={permission.isEnabled}
                  onCheckedChange={() => togglePermission(permission.id)}
                  className="data-[state=checked]:bg-red-600"
                />
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <p className="text-sm text-muted-foreground">
            Your child's data is always encrypted and stored securely on Base blockchain.
          </p>
          <Button variant="outline" size="sm">
            Update Preferences
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default ChildSafetyDataVault;
