import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaShieldAlt, FaLock, FaEye, FaEyeSlash, FaUser, FaChild, FaHome, 
  FaSchool, FaHeart, FaBrain, FaCog, FaBell, FaDownload, FaUpload,
  FaTrash, FaCheck, FaTimes, FaInfoCircle, FaExclamationTriangle,
  FaDatabase, FaCloud, FaMobile, FaDesktop, FaWifi, FaWifiOff,
  FaKey, FaFingerprint, FaQrcode, FaHistory, FaChartLine, FaShareAlt
} from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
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

// Privacy settings data
const privacySettings = {
  dataCollection: {
    healthData: true,
    locationData: false,
    activityData: true,
    emergencyContacts: true,
    photos: false,
    voiceRecordings: false
  },
  sharing: {
    withFamily: true,
    withDoctors: true,
    withSchools: false,
    withEmergencyServices: true,
    anonymousAnalytics: true,
    researchParticipation: false
  },
  security: {
    twoFactorAuth: true,
    biometricLogin: false,
    sessionTimeout: 30,
    dataEncryption: true,
    secureBackup: true,
    auditLogging: true
  },
  notifications: {
    securityAlerts: true,
    dataAccess: true,
    locationSharing: true,
    emergencyAlerts: true,
    weeklyReports: false,
    marketingEmails: false
  },
  dataRetention: {
    healthRecords: 7, // years
    locationHistory: 1, // year
    activityLogs: 2, // years
    emergencyContacts: 10, // years
    photos: 0, // years (delete immediately)
    voiceRecordings: 0 // years (delete immediately)
  }
};

const ChildSafetyPrivacy = () => {
  const [settings, setSettings] = useState(privacySettings);
  const [isLoading, setIsLoading] = useState(true);
  const [hasChanges, setHasChanges] = useState(false);
  const [activeTab, setActiveTab] = useState("data-collection");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [securityScore, setSecurityScore] = useState(85);

  useEffect(() => {
    // Simulate loading privacy settings
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    // Calculate security score based on settings
    let score = 0;
    let totalChecks = 0;

    // Data collection security
    if (settings.dataCollection.healthData) score += 10;
    if (!settings.dataCollection.locationData) score += 15; // Better privacy
    if (settings.dataCollection.activityData) score += 10;
    if (settings.dataCollection.emergencyContacts) score += 10;
    if (!settings.dataCollection.photos) score += 10; // Better privacy
    if (!settings.dataCollection.voiceRecordings) score += 10; // Better privacy
    totalChecks += 6;

    // Security features
    if (settings.security.twoFactorAuth) score += 15;
    if (settings.security.biometricLogin) score += 10;
    if (settings.security.dataEncryption) score += 15;
    if (settings.security.secureBackup) score += 10;
    if (settings.security.auditLogging) score += 10;
    totalChecks += 5;

    setSecurityScore(Math.min(100, Math.round((score / (totalChecks * 10)) * 100)));
  }, [settings]);

  const handleSettingChange = (category: string, setting: string, value: boolean | number) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSaveSettings = () => {
    // Simulate saving settings
    setTimeout(() => {
      setHasChanges(false);
      // Show success message
    }, 1000);
  };

  const handleResetSettings = () => {
    setSettings(privacySettings);
    setHasChanges(false);
  };

  const getSecurityLevel = (score: number) => {
    if (score >= 90) return { level: "Excellent", color: "text-green-600", bgColor: "bg-green-100" };
    if (score >= 70) return { level: "Good", color: "text-yellow-600", bgColor: "bg-yellow-100" };
    if (score >= 50) return { level: "Fair", color: "text-orange-600", bgColor: "bg-orange-100" };
    return { level: "Poor", color: "text-red-600", bgColor: "bg-red-100" };
  };

  const securityLevel = getSecurityLevel(securityScore);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading privacy settings...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="container mx-auto py-8 px-4 max-w-6xl space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 dark:from-red-950/30 dark:to-orange-950/30 backdrop-blur-sm"></div>
        <div className="relative p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-sm font-medium">
                <FaShieldAlt className="h-4 w-4 mr-2" /> Child Safety Privacy
              </div>
              <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                <FaLock className="h-8 w-8 text-red-500" />
                Privacy & Security Settings
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Control how your child's safety data is collected, stored, and shared. Your child's privacy is our top priority.
              </p>
            </div>
            
            <div className="flex flex-col items-end space-y-4">
              <div className="text-right">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium">Security Score</span>
                  <Badge className={`${securityLevel.bgColor} ${securityLevel.color} border-0`}>
                    {securityLevel.level}
                  </Badge>
                </div>
                <Progress value={securityScore} className="w-32 h-2" />
                <span className="text-xs text-gray-500">{securityScore}/100</span>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleResetSettings}>
                  Reset
                </Button>
                <Button 
                  onClick={handleSaveSettings}
                  disabled={!hasChanges}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Settings Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="data-collection">Data Collection</TabsTrigger>
          <TabsTrigger value="sharing">Sharing</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="data-retention">Data Retention</TabsTrigger>
        </TabsList>

        {/* Data Collection Tab */}
        <TabsContent value="data-collection" className="space-y-6">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaDatabase className="h-5 w-5 text-blue-500" />
                  Data Collection Settings
                </CardTitle>
                <CardDescription>
                  Control what data we collect about your child's safety and health
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(settings.dataCollection).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label className="text-base font-medium">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </Label>
                      <p className="text-sm text-gray-600">
                        {getDataCollectionDescription(key)}
                      </p>
                    </div>
                    <Switch
                      checked={value as boolean}
                      onCheckedChange={(checked) => handleSettingChange('dataCollection', key, checked)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Sharing Tab */}
        <TabsContent value="sharing" className="space-y-6">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaShareAlt className="h-5 w-5 text-green-500" />
                  Data Sharing Settings
                </CardTitle>
                <CardDescription>
                  Control who can access your child's safety data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(settings.sharing).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label className="text-base font-medium">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </Label>
                      <p className="text-sm text-gray-600">
                        {getSharingDescription(key)}
                      </p>
                    </div>
                    <Switch
                      checked={value as boolean}
                      onCheckedChange={(checked) => handleSettingChange('sharing', key, checked)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaKey className="h-5 w-5 text-purple-500" />
                  Security Settings
                </CardTitle>
                <CardDescription>
                  Advanced security features to protect your child's data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(settings.security).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label className="text-base font-medium">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </Label>
                      <p className="text-sm text-gray-600">
                        {getSecurityDescription(key)}
                      </p>
                    </div>
                    {key === 'sessionTimeout' ? (
                      <Select
                        value={value.toString()}
                        onValueChange={(val) => handleSettingChange('security', key, parseInt(val))}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Switch
                        checked={value as boolean}
                        onCheckedChange={(checked) => handleSettingChange('security', key, checked)}
                      />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaBell className="h-5 w-5 text-yellow-500" />
                  Notification Settings
                </CardTitle>
                <CardDescription>
                  Choose what privacy-related notifications you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(settings.notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label className="text-base font-medium">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </Label>
                      <p className="text-sm text-gray-600">
                        {getNotificationDescription(key)}
                      </p>
                    </div>
                    <Switch
                      checked={value as boolean}
                      onCheckedChange={(checked) => handleSettingChange('notifications', key, checked)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Data Retention Tab */}
        <TabsContent value="data-retention" className="space-y-6">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FaHistory className="h-5 w-5 text-indigo-500" />
                  Data Retention Settings
                </CardTitle>
                <CardDescription>
                  Control how long we keep your child's data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(settings.dataRetention).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <Label className="text-base font-medium">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </Label>
                      <p className="text-sm text-gray-600">
                        {getRetentionDescription(key)}
                      </p>
                    </div>
                    <Select
                      value={value.toString()}
                      onValueChange={(val) => handleSettingChange('dataRetention', key, parseInt(val))}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Delete immediately</SelectItem>
                        <SelectItem value="1">1 year</SelectItem>
                        <SelectItem value="2">2 years</SelectItem>
                        <SelectItem value="5">5 years</SelectItem>
                        <SelectItem value="7">7 years</SelectItem>
                        <SelectItem value="10">10 years</SelectItem>
                        <SelectItem value="18">Until child is 18</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>

      {/* Privacy Tips */}
      <motion.div variants={itemVariants}>
        <Alert>
          <FaInfoCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Privacy Tip:</strong> We recommend enabling two-factor authentication and data encryption for maximum security. 
            Your child's data is encrypted end-to-end and stored securely on our servers.
          </AlertDescription>
        </Alert>
      </motion.div>

      {/* Data Export/Delete */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FaDownload className="h-5 w-5 text-gray-500" />
              Data Management
            </CardTitle>
            <CardDescription>
              Export or delete your child's data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button variant="outline" className="gap-2">
                <FaDownload className="h-4 w-4" />
                Export All Data
              </Button>
              <Button variant="outline" className="gap-2 text-red-600 hover:text-red-600">
                <FaTrash className="h-4 w-4" />
                Delete All Data
              </Button>
              <Button variant="outline" className="gap-2">
                <FaChartLine className="h-4 w-4" />
                View Data Summary
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

// Helper functions for descriptions
const getDataCollectionDescription = (key: string) => {
  const descriptions: Record<string, string> = {
    healthData: "Collect health records, vaccinations, and medical history",
    locationData: "Track your child's location for safety monitoring",
    activityData: "Monitor physical activities and safety behaviors",
    emergencyContacts: "Store emergency contact information",
    photos: "Store photos related to safety incidents",
    voiceRecordings: "Record voice messages for emergency situations"
  };
  return descriptions[key] || "Data collection setting";
};

const getSharingDescription = (key: string) => {
  const descriptions: Record<string, string> = {
    withFamily: "Share data with family members and guardians",
    withDoctors: "Share health data with healthcare providers",
    withSchools: "Share relevant data with educational institutions",
    withEmergencyServices: "Share data with emergency responders when needed",
    anonymousAnalytics: "Use anonymized data to improve our services",
    researchParticipation: "Participate in child safety research studies"
  };
  return descriptions[key] || "Data sharing setting";
};

const getSecurityDescription = (key: string) => {
  const descriptions: Record<string, string> = {
    twoFactorAuth: "Require additional verification when logging in",
    biometricLogin: "Use fingerprint or face recognition for login",
    sessionTimeout: "Automatically log out after inactivity",
    dataEncryption: "Encrypt all data in transit and at rest",
    secureBackup: "Create encrypted backups of your data",
    auditLogging: "Log all access to your child's data"
  };
  return descriptions[key] || "Security setting";
};

const getNotificationDescription = (key: string) => {
  const descriptions: Record<string, string> = {
    securityAlerts: "Get notified of security-related events",
    dataAccess: "Get notified when someone accesses your data",
    locationSharing: "Get notified when location is shared",
    emergencyAlerts: "Get notified of emergency situations",
    weeklyReports: "Receive weekly privacy and security reports",
    marketingEmails: "Receive marketing and promotional emails"
  };
  return descriptions[key] || "Notification setting";
};

const getRetentionDescription = (key: string) => {
  const descriptions: Record<string, string> = {
    healthRecords: "How long to keep medical and health records",
    locationHistory: "How long to keep location tracking data",
    activityLogs: "How long to keep activity and behavior logs",
    emergencyContacts: "How long to keep emergency contact information",
    photos: "How long to keep photos and images",
    voiceRecordings: "How long to keep voice recordings"
  };
  return descriptions[key] || "Data retention setting";
};

export default ChildSafetyPrivacy;
