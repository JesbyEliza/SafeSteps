import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { 
  User, Shield, Bell, Clock, Palette, Lock, Mail, Phone, Globe, 
  RefreshCw, Save, UserPlus, Upload, LogOut, MapPin, Eye, AlertTriangle,
  Baby, Heart, Settings, Users, Camera, Mic, Smartphone
} from "lucide-react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import PageTitle from "@/components/layout/PageTitle";
import { useToast } from "@/components/ui/use-toast";

const ProfileSettings = () => {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    childName: "Jesby Eliza",
    childAge: "8",
    emergencyContact: "+1 (555) 987-6543",
    language: "english",
    theme: "system",
    emailNotifications: true,
    appNotifications: true,
    marketingEmails: false,
    dataSharing: true,
    locationTracking: true,
    screenTimeMonitoring: true,
    emergencyAlerts: true,
    activityTracking: true
  });

  const handleChange = (field: string, value: any) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  const handleSave = () => {
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Profile updated",
        description: "Your profile settings have been saved successfully.",
      });
      setIsSaving(false);
    }, 1000);
  };

  const handleAvatarUpload = () => {
    // Trigger file input click
    document.getElementById('avatar-upload')?.click();
  };

  return (
    <div className="space-y-8 pb-10">
      <PageTitle title="Safety Profile Settings" subtitle="Manage your child safety monitoring preferences and account settings" />
      
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-border/50 overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-blue-500 to-green-500"></div>
            <div className="px-6 pb-6">
              <div className="flex justify-center -mt-12">
                <div className="relative">
                  <Avatar className="h-24 w-24 border-4 border-background">
                    <AvatarImage src="https://t4.ftcdn.net/jpg/00/87/28/19/360_F_87281963_29bnkFXa6RQnJYWeRfrSpieagNxw1Rru.jpg" alt={user?.name || "User"} />
                    <AvatarFallback>{user?.name?.substring(0, 2) || "JE"}</AvatarFallback>
                  </Avatar>
                  <button 
                    className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-1.5 shadow-md hover:bg-blue-600 transition-colors"
                    onClick={handleAvatarUpload}
                  >
                    <Upload className="h-4 w-4" />
                  </button>
                  <input 
                    type="file" 
                    id="avatar-upload" 
                    className="hidden" 
                    accept="image/*" 
                  />
                </div>
              </div>
              
              <div className="mt-4 text-center">
                <h3 className="text-xl font-semibold">{user?.name || "User Name"}</h3>
                <p className="text-sm text-muted-foreground">{user?.email || "user@example.com"}</p>
              </div>
              
              <div className="mt-6 space-y-3">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <User className="mr-2 h-4 w-4" />
                  View Public Profile
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start text-red-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950" 
                  size="sm"
                  onClick={logout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </Card>
          
          <div className="mt-4 hidden md:block text-xs text-center text-muted-foreground">
            Member since {new Date().getFullYear() - 1}
          </div>
        </motion.div>
        
        {/* Settings Tabs */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList className="grid grid-cols-5 w-full max-w-3xl">
              <TabsTrigger value="personal" className="flex gap-2 items-center">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Personal</span>
              </TabsTrigger>
              <TabsTrigger value="child" className="flex gap-2 items-center">
                <Baby className="h-4 w-4" />
                <span className="hidden sm:inline">Child Info</span>
              </TabsTrigger>
              <TabsTrigger value="safety" className="flex gap-2 items-center">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Safety</span>
              </TabsTrigger>
              <TabsTrigger value="account" className="flex gap-2 items-center">
                <Lock className="h-4 w-4" />
                <span className="hidden sm:inline">Account</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex gap-2 items-center">
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">Alerts</span>
              </TabsTrigger>
            </TabsList>
            
            {/* Personal Information */}
            <TabsContent value="personal" className="space-y-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2 text-health-primary" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>
                    Update your basic profile information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input 
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Cancel</Button>
                  <Button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-health-primary hover:bg-health-dark"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Saving
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            {/* Child Information */}
            <TabsContent value="child" className="space-y-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Baby className="h-5 w-5 mr-2 text-blue-500" />
                    Child Information
                  </CardTitle>
                  <CardDescription>
                    Manage your child's profile and safety settings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="childName">Child's Name</Label>
                      <Input 
                        id="childName"
                        value={formData.childName}
                        onChange={(e) => handleChange('childName', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="childAge">Child's Age</Label>
                      <Input 
                        id="childAge"
                        value={formData.childAge}
                        onChange={(e) => handleChange('childAge', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Emergency Contact</Label>
                      <Input 
                        id="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={(e) => handleChange('emergencyContact', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Home Address</Label>
                      <Input 
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Cancel</Button>
                  <Button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-blue-500 hover:bg-blue-600"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Saving
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            {/* Safety Settings */}
            <TabsContent value="safety" className="space-y-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-green-500" />
                    Safety Monitoring Settings
                  </CardTitle>
                  <CardDescription>
                    Configure how we monitor your child's safety and activities
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-blue-500" />
                          Location Tracking
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Monitor your child's location in real-time
                        </div>
                      </div>
                      <Switch 
                        checked={formData.locationTracking}
                        onCheckedChange={(checked) => handleChange('locationTracking', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                          <Eye className="h-4 w-4 text-purple-500" />
                          Screen Time Monitoring
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Track and limit screen time usage
                        </div>
                      </div>
                      <Switch 
                        checked={formData.screenTimeMonitoring}
                        onCheckedChange={(checked) => handleChange('screenTimeMonitoring', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          Emergency Alerts
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Receive immediate alerts for safety concerns
                        </div>
                      </div>
                      <Switch 
                        checked={formData.emergencyAlerts}
                        onCheckedChange={(checked) => handleChange('emergencyAlerts', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                          <Heart className="h-4 w-4 text-pink-500" />
                          Activity Tracking
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Monitor physical activity and health metrics
                        </div>
                      </div>
                      <Switch 
                        checked={formData.activityTracking}
                        onCheckedChange={(checked) => handleChange('activityTracking', checked)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="ml-auto bg-green-500 hover:bg-green-600"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Saving
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Safety Settings
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            {/* Account Settings */}
            <TabsContent value="account" className="space-y-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="h-5 w-5 mr-2 text-health-primary" />
                    Security Settings
                  </CardTitle>
                  <CardDescription>
                    Manage your password and security preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" placeholder="••••••••" />
                    </div>
                    <Separator />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" placeholder="••••••••" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input id="confirm-password" type="password" placeholder="••••••••" />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium">Two-Factor Authentication</h3>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium">Enable 2FA</div>
                        <div className="text-sm text-muted-foreground">Add an extra layer of security to your account</div>
                      </div>
                      <Switch checked={false} />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Cancel</Button>
                  <Button 
                    className="bg-health-primary hover:bg-health-dark"
                  >
                    <Save className="mr-2 h-4 w-4" />
                    Update Password
                  </Button>
                </CardFooter>
              </Card>
              
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center text-red-500">
                    <Shield className="h-5 w-5 mr-2" />
                    Danger Zone
                  </CardTitle>
                  <CardDescription>
                    These actions are irreversible
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border border-red-100 dark:border-red-900/30 rounded-lg bg-red-50 dark:bg-red-900/10">
                      <h3 className="font-medium text-red-500 mb-1">Delete Account</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        Once you delete your account, all your data will be permanently removed.
                        This action cannot be undone.
                      </p>
                      <Button variant="destructive" size="sm">
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Preferences */}
            <TabsContent value="preferences" className="space-y-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Palette className="h-5 w-5 mr-2 text-health-primary" />
                    App Preferences
                  </CardTitle>
                  <CardDescription>
                    Customize your app experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label>Language</Label>
                      <Select 
                        value={formData.language}
                        onValueChange={(value) => handleChange('language', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a language" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="english">English</SelectItem>
                          <SelectItem value="spanish">Spanish</SelectItem>
                          <SelectItem value="french">French</SelectItem>
                          <SelectItem value="german">German</SelectItem>
                          <SelectItem value="japanese">Japanese</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-3">
                      <Label>Theme</Label>
                      <Select 
                        value={formData.theme}
                        onValueChange={(value) => handleChange('theme', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select theme" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="dark">Dark</SelectItem>
                          <SelectItem value="system">System Default</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-4">
                    <h3 className="text-sm font-medium">Privacy</h3>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium">Data Sharing</div>
                        <div className="text-sm text-muted-foreground">
                          Allow anonymized health data to be used for research
                        </div>
                      </div>
                      <Switch 
                        checked={formData.dataSharing}
                        onCheckedChange={(checked) => handleChange('dataSharing', checked)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="ml-auto bg-health-primary hover:bg-health-dark"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Saving
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Preferences
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            
            {/* Safety Alerts */}
            <TabsContent value="notifications" className="space-y-4">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2 text-orange-500" />
                    Safety Alert Settings
                  </CardTitle>
                  <CardDescription>
                    Configure how and when you receive safety alerts
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          Emergency Alerts
                        </div>
                        <div className="text-sm text-muted-foreground">Immediate alerts for safety emergencies</div>
                      </div>
                      <Switch 
                        checked={formData.emergencyAlerts}
                        onCheckedChange={(checked) => handleChange('emergencyAlerts', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-blue-500" />
                          Location Alerts
                        </div>
                        <div className="text-sm text-muted-foreground">Alerts when child leaves safe zones</div>
                      </div>
                      <Switch 
                        checked={formData.appNotifications}
                        onCheckedChange={(checked) => handleChange('appNotifications', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                          <Eye className="h-4 w-4 text-purple-500" />
                          Screen Time Alerts
                        </div>
                        <div className="text-sm text-muted-foreground">Alerts for excessive screen time</div>
                      </div>
                      <Switch 
                        checked={formData.emailNotifications}
                        onCheckedChange={(checked) => handleChange('emailNotifications', checked)}
                      />
                    </div>
                    
                    <Separator />
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-medium flex items-center gap-2">
                          <Heart className="h-4 w-4 text-pink-500" />
                          Health Alerts
                        </div>
                        <div className="text-sm text-muted-foreground">Alerts for health and activity concerns</div>
                      </div>
                      <Switch 
                        checked={formData.marketingEmails}
                        onCheckedChange={(checked) => handleChange('marketingEmails', checked)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="ml-auto bg-orange-500 hover:bg-orange-600"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Saving
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Alert Settings
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileSettings; 