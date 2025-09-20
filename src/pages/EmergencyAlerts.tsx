import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import { 
  AlertTriangle, 
  Bell, 
  Phone, 
  MapPin, 
  Clock, 
  Shield, 
  Eye, 
  Battery,
  Signal,
  CheckCircle,
  XCircle,
  Settings,
  Volume2,
  VolumeX,
  History,
  Plus,
  Send,
  Loader2
} from "lucide-react";
import PageTitle from "@/components/layout/PageTitle";

const EmergencyAlerts = () => {
  const { toast } = useToast();
  const [isCalling, setIsCalling] = useState(false);
  const [isSendingAlert, setIsSendingAlert] = useState(false);
  const [alertCount, setAlertCount] = useState(0);
  const [lastEmergencyTime, setLastEmergencyTime] = useState(null);
  
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "location",
      title: "Left Safety Zone",
      description: "Jesby Eliza left the school zone at 2:15 PM",
      timestamp: "2 minutes ago",
      severity: "high",
      status: "active",
      location: "Central Park, San Francisco",
      action: "Contacted school, waiting for response"
    },
    {
      id: 2,
      type: "device",
      title: "Device Battery Low",
      description: "Jesby Eliza's watch battery is at 15%",
      timestamp: "15 minutes ago",
      severity: "medium",
      status: "resolved",
      location: "School - Lincoln Elementary",
      action: "Device charged, battery now at 85%"
    },
    {
      id: 3,
      type: "screen_time",
      title: "Excessive Screen Time",
      description: "Screen time limit exceeded by 1 hour",
      timestamp: "1 hour ago",
      severity: "low",
      status: "resolved",
      location: "Home",
      action: "Screen time restricted, limit enforced"
    },
    {
      id: 4,
      type: "emergency",
      title: "Emergency Button Pressed",
      description: "Emergency button was pressed by Jesby Eliza",
      timestamp: "2 hours ago",
      severity: "critical",
      status: "resolved",
      location: "Playground - Central Park",
      action: "False alarm, child confirmed safe"
    }
  ]);

  const [emergencyContacts] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      relationship: "Mother",
      phone: "+1 (555) 123-4567",
      isPrimary: true
    },
    {
      id: 2,
      name: "Michael Johnson",
      relationship: "Father",
      phone: "+1 (555) 987-6543",
      isPrimary: false
    },
    {
      id: 3,
      name: "Lincoln Elementary",
      relationship: "School",
      phone: "+1 (555) 456-7890",
      isPrimary: false
    },
    {
      id: 4,
      name: "Emergency Services",
      relationship: "Emergency",
      phone: "911",
      isPrimary: false
    }
  ]);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "critical":
        return "bg-red-500/10 text-red-600 border-red-200";
      case "high":
        return "bg-orange-500/10 text-orange-600 border-orange-200";
      case "medium":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-200";
      case "low":
        return "bg-blue-500/10 text-blue-600 border-blue-200";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-200";
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case "critical":
        return <AlertTriangle className="h-4 w-4" />;
      case "high":
        return <Bell className="h-4 w-4" />;
      case "medium":
        return <Shield className="h-4 w-4" />;
      case "low":
        return <Eye className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "location":
        return <MapPin className="h-4 w-4" />;
      case "device":
        return <Battery className="h-4 w-4" />;
      case "screen_time":
        return <Eye className="h-4 w-4" />;
      case "emergency":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  // Real-time alert simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new alerts every 30 seconds
      if (Math.random() < 0.1) { // 10% chance every 30 seconds
        const newAlert = {
          id: Date.now(),
          type: "location",
          title: "Safety Zone Alert",
          description: `Jesby Eliza entered a new safety zone at ${new Date().toLocaleTimeString()}`,
          timestamp: "Just now",
          severity: "medium",
          status: "active",
          location: "Central Park, San Francisco",
          action: "Monitoring location changes"
        };
        setAlerts(prev => [newAlert, ...prev]);
        setAlertCount(prev => prev + 1);
        
        toast({
          title: "New Safety Alert",
          description: "Jesby Eliza's location has changed",
          variant: "default",
        });
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [toast]);

  const handleCallEmergency = async () => {
    setIsCalling(true);
    setLastEmergencyTime(new Date());
    
    // Simulate emergency call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Add emergency alert
    const emergencyAlert = {
      id: Date.now(),
      type: "emergency",
      title: "Emergency Call Initiated",
      description: "Emergency services have been contacted for Jesby Eliza",
      timestamp: "Just now",
      severity: "critical",
      status: "active",
      location: "Current Location",
      action: "Emergency services dispatched"
    };
    
    setAlerts(prev => [emergencyAlert, ...prev]);
    setAlertCount(prev => prev + 1);
    
    toast({
      title: "Emergency Call Initiated",
      description: "Emergency services have been contacted. Help is on the way.",
      variant: "destructive",
    });
    
    setIsCalling(false);
  };

  const handleSendAlert = async () => {
    setIsSendingAlert(true);
    
    // Simulate sending alert to all contacts
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Add alert notification
    const alertNotification = {
      id: Date.now(),
      type: "emergency",
      title: "Emergency Alert Sent",
      description: "Emergency alert has been sent to all contacts",
      timestamp: "Just now",
      severity: "high",
      status: "active",
      location: "All Emergency Contacts",
      action: "All contacts notified via SMS and email"
    };
    
    setAlerts(prev => [alertNotification, ...prev]);
    setAlertCount(prev => prev + 1);
    
    toast({
      title: "Emergency Alert Sent",
      description: "All emergency contacts have been notified immediately.",
      variant: "default",
    });
    
    setIsSendingAlert(false);
  };

  const resolveAlert = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: "resolved" } : alert
    ));
    
    toast({
      title: "Alert Resolved",
      description: "The safety alert has been marked as resolved.",
      variant: "default",
    });
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <PageTitle 
          title="Emergency Alerts" 
          subtitle="Monitor and respond to safety alerts for Jesby Eliza in real-time" 
        />
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Live Monitoring</span>
          </div>
          {alertCount > 0 && (
            <Badge className="bg-red-500/10 text-red-600 border-red-200 animate-pulse">
              <Bell className="h-3 w-3 mr-1" />
              {alertCount} New Alert{alertCount > 1 ? 's' : ''}
            </Badge>
          )}
        </div>
      </div>
      
      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Alerts</p>
                  <p className="text-2xl font-bold text-red-600">
                    {alerts.filter(a => a.status === "active").length}
                  </p>
                  {alerts.filter(a => a.status === "active").length > 0 && (
                    <div className="flex items-center gap-1 mt-1">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-red-500">Live</span>
                    </div>
                  )}
                </div>
                <AlertTriangle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Resolved Today</p>
                  <p className="text-2xl font-bold text-green-600">
                    {alerts.filter(a => a.status === "resolved").length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Critical Alerts</p>
                  <p className="text-2xl font-bold text-red-600">
                    {alerts.filter(a => a.severity === "critical").length}
                  </p>
                </div>
                <Bell className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Response Time</p>
                  <p className="text-2xl font-bold text-blue-600">2.3m</p>
                </div>
                <Clock className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Emergency Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="border-red-200 dark:border-red-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" />
              Emergency Actions
            </CardTitle>
            <CardDescription>
              Quick access to emergency contacts and immediate actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button 
                onClick={handleCallEmergency}
                disabled={isCalling}
                className="h-16 bg-red-500 hover:bg-red-600 text-white gap-3 disabled:opacity-50"
              >
                {isCalling ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Phone className="h-5 w-5" />
                )}
                <div className="text-left">
                  <div className="font-semibold">
                    {isCalling ? "Calling..." : "Call Emergency"}
                  </div>
                  <div className="text-sm opacity-90">911 - Immediate Response</div>
                </div>
              </Button>
              <Button 
                onClick={handleSendAlert}
                disabled={isSendingAlert}
                className="h-16 bg-orange-500 hover:bg-orange-600 text-white gap-3 disabled:opacity-50"
              >
                {isSendingAlert ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Bell className="h-5 w-5" />
                )}
                <div className="text-left">
                  <div className="font-semibold">
                    {isSendingAlert ? "Sending..." : "Send Alert"}
                  </div>
                  <div className="text-sm opacity-90">Notify All Contacts</div>
                </div>
              </Button>
            </div>
            {lastEmergencyTime && (
              <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-200">
                <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="text-sm font-medium">Last Emergency Call:</span>
                  <span className="text-sm">{lastEmergencyTime.toLocaleTimeString()}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs for different views */}
      <Tabs defaultValue="alerts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Recent Alerts
          </TabsTrigger>
          <TabsTrigger value="contacts" className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            Emergency Contacts
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Alert Settings
          </TabsTrigger>
        </TabsList>

        {/* Recent Alerts Tab */}
        <TabsContent value="alerts" className="space-y-4">
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className={`border-l-4 ${
                  alert.severity === "critical" ? "border-red-500" :
                  alert.severity === "high" ? "border-orange-500" :
                  alert.severity === "medium" ? "border-yellow-500" :
                  "border-blue-500"
                }`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          alert.severity === "critical" ? "bg-red-500/10" :
                          alert.severity === "high" ? "bg-orange-500/10" :
                          alert.severity === "medium" ? "bg-yellow-500/10" :
                          "bg-blue-500/10"
                        }`}>
                          {getTypeIcon(alert.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{alert.title}</h3>
                            <Badge className={getSeverityColor(alert.severity)}>
                              {getSeverityIcon(alert.severity)}
                              <span className="ml-1 capitalize">{alert.severity}</span>
                            </Badge>
                            <Badge variant={alert.status === "active" ? "destructive" : "secondary"}>
                              {alert.status === "active" ? "Active" : "Resolved"}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-3">{alert.description}</p>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span>{alert.timestamp}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span>{alert.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Shield className="h-4 w-4 text-muted-foreground" />
                              <span>{alert.action}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      {alert.status === "active" && (
                        <Button
                          onClick={() => resolveAlert(alert.id)}
                          variant="outline"
                          size="sm"
                          className="gap-2"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Resolve
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Emergency Contacts Tab */}
        <TabsContent value="contacts" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-blue-500" />
                  Emergency Contacts
                </CardTitle>
                <CardDescription>
                  Manage emergency contacts who will be notified in case of alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencyContacts.map((contact, index) => (
                    <motion.div
                      key={contact.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                          <Phone className="h-5 w-5 text-blue-500" />
                        </div>
                        <div>
                          <h4 className="font-medium">{contact.name}</h4>
                          <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm">{contact.phone}</span>
                        {contact.isPrimary && (
                          <Badge className="bg-blue-500/10 text-blue-600 border-blue-200">
                            Primary
                          </Badge>
                        )}
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => {
                            toast({
                              title: "Calling Contact",
                              description: `Calling ${contact.name} at ${contact.phone}`,
                              variant: "default",
                            });
                          }}
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Alert Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-500" />
                  Alert Settings
                </CardTitle>
                <CardDescription>
                  Configure how and when you receive emergency alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div>
                      <h4 className="font-medium">Push Notifications</h4>
                      <p className="text-sm text-muted-foreground">Receive alerts on your mobile device</p>
                    </div>
                    <Button variant="outline" size="sm">Enabled</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div>
                      <h4 className="font-medium">Email Alerts</h4>
                      <p className="text-sm text-muted-foreground">Send alerts to your email address</p>
                    </div>
                    <Button variant="outline" size="sm">Enabled</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div>
                      <h4 className="font-medium">SMS Notifications</h4>
                      <p className="text-sm text-muted-foreground">Send critical alerts via SMS</p>
                    </div>
                    <Button variant="outline" size="sm">Enabled</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div>
                      <h4 className="font-medium">Sound Alerts</h4>
                      <p className="text-sm text-muted-foreground">Play sound for emergency alerts</p>
                    </div>
                    <Button variant="outline" size="sm">Enabled</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EmergencyAlerts;
