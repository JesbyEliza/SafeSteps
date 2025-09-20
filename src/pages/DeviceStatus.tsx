import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Smartphone, 
  Watch, 
  Wifi, 
  Battery, 
  Signal, 
  Settings, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  MapPin,
  Eye,
  Heart,
  Clock,
  Shield,
  Plus,
  Trash2,
  Edit,
  Power
} from "lucide-react";
import PageTitle from "@/components/layout/PageTitle";

const DeviceStatus = () => {
  const [devices, setDevices] = useState([
    {
      id: 1,
      name: "Jesby Eliza's Watch",
      type: "watch",
      model: "Galaxy Watch 5",
      status: "connected",
      battery: 85,
      signal: "strong",
      lastSync: "2 minutes ago",
      features: ["GPS", "Heart Rate", "Emergency Button", "Screen Time"],
      location: "School - Lincoln Elementary",
      temperature: "Normal",
      storage: 78,
      firmware: "4.5.2",
      icon: Watch,
      color: "blue"
    },
    {
      id: 2,
      name: "Jesby Eliza's Phone",
      type: "phone",
      model: "iPhone 13",
      status: "connected",
      battery: 72,
      signal: "medium",
      lastSync: "5 minutes ago",
      features: ["GPS", "Camera", "Screen Time", "App Control"],
      location: "School - Lincoln Elementary",
      temperature: "Normal",
      storage: 45,
      firmware: "iOS 16.1",
      icon: Smartphone,
      color: "green"
    },
    {
      id: 3,
      name: "Home Monitor",
      type: "monitor",
      model: "SafetyCam Pro",
      status: "disconnected",
      battery: 0,
      signal: "none",
      lastSync: "2 hours ago",
      features: ["Camera", "Motion Detection", "Night Vision"],
      location: "Home - Living Room",
      temperature: "Unknown",
      storage: 92,
      firmware: "2.1.0",
      icon: Eye,
      color: "red"
    },
    {
      id: 4,
      name: "School Tracker",
      type: "tracker",
      model: "SafeZone Beacon",
      status: "connected",
      battery: 95,
      signal: "excellent",
      lastSync: "1 minute ago",
      features: ["GPS", "Proximity", "Alert System"],
      location: "School - Main Entrance",
      temperature: "Normal",
      storage: 23,
      firmware: "1.8.3",
      icon: MapPin,
      color: "purple"
    }
  ]);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "connected":
        return "bg-green-500/10 text-green-600 border-green-200";
      case "disconnected":
        return "bg-red-500/10 text-red-600 border-red-200";
      case "low_battery":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-200";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4" />;
      case "disconnected":
        return <XCircle className="h-4 w-4" />;
      case "low_battery":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <XCircle className="h-4 w-4" />;
    }
  };

  const getBatteryColor = (battery) => {
    if (battery > 50) return "text-green-500";
    if (battery > 20) return "text-yellow-500";
    return "text-red-500";
  };

  const getSignalIcon = (signal) => {
    switch (signal) {
      case "excellent":
        return <Signal className="h-4 w-4 text-green-500" />;
      case "strong":
        return <Signal className="h-4 w-4 text-green-500" />;
      case "medium":
        return <Signal className="h-4 w-4 text-yellow-500" />;
      case "weak":
        return <Signal className="h-4 w-4 text-orange-500" />;
      case "none":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Signal className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <PageTitle 
        title="Device Status" 
        subtitle="Monitor all connected devices and their health status for Jesby Eliza's safety" 
      />
      
      {/* Summary Cards */}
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
                  <p className="text-sm font-medium text-muted-foreground">Total Devices</p>
                  <p className="text-2xl font-bold">{devices.length}</p>
                </div>
                <Smartphone className="h-8 w-8 text-blue-500" />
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
                  <p className="text-sm font-medium text-muted-foreground">Connected</p>
                  <p className="text-2xl font-bold text-green-600">
                    {devices.filter(d => d.status === "connected").length}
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
                  <p className="text-sm font-medium text-muted-foreground">Issues</p>
                  <p className="text-2xl font-bold text-red-600">
                    {devices.filter(d => d.status === "disconnected" || d.battery < 20).length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-500" />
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
                  <p className="text-sm font-medium text-muted-foreground">Avg Battery</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {Math.round(devices.reduce((sum, d) => sum + d.battery, 0) / devices.length)}%
                  </p>
                </div>
                <Battery className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Refresh Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Device Monitoring</h3>
                <p className="text-sm text-muted-foreground">
                  Real-time status of all connected safety devices
                </p>
              </div>
              <Button 
                onClick={handleRefresh} 
                disabled={isRefreshing}
                className="gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh All
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs for different views */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="details" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Device Details
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Alerts
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {devices.map((device, index) => {
              const DeviceIcon = device.icon;
              
              return (
                <motion.div
                  key={device.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className={`border-${device.color}-200 dark:border-${device.color}-800`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`h-12 w-12 rounded-full bg-${device.color}-500/10 flex items-center justify-center`}>
                            <DeviceIcon className={`h-6 w-6 text-${device.color}-500`} />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold">{device.name}</h3>
                            <p className="text-sm text-muted-foreground">{device.model}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(device.status)}>
                          {getStatusIcon(device.status)}
                          <span className="ml-1 capitalize">{device.status}</span>
                        </Badge>
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span>Battery</span>
                              <span className={getBatteryColor(device.battery)}>{device.battery}%</span>
                            </div>
                            <Progress value={device.battery} className="h-2" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span>Signal</span>
                              <span className="capitalize">{device.signal}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              {getSignalIcon(device.signal)}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Last Sync:</span>
                            <span>{device.lastSync}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Location:</span>
                            <span className="truncate ml-2">{device.location}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Temperature:</span>
                            <span>{device.temperature}</span>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            <Settings className="h-4 w-4 mr-1" />
                            Settings
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <RefreshCw className="h-4 w-4 mr-1" />
                            Sync
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </TabsContent>

        {/* Device Details Tab */}
        <TabsContent value="details" className="space-y-4">
          {devices.map((device, index) => {
            const DeviceIcon = device.icon;
            
            return (
              <motion.div
                key={device.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <DeviceIcon className={`h-6 w-6 text-${device.color}-500`} />
                        <div>
                          <CardTitle>{device.name}</CardTitle>
                          <CardDescription>{device.model} • {device.firmware}</CardDescription>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-red-500">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Device Information</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Type:</span>
                              <span className="capitalize">{device.type}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Firmware:</span>
                              <span>{device.firmware}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Storage:</span>
                              <span>{device.storage}% used</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Temperature:</span>
                              <span>{device.temperature}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Features</h4>
                          <div className="flex flex-wrap gap-2">
                            {device.features.map((feature, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2">Battery Status</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Current Level</span>
                              <span className={getBatteryColor(device.battery)}>{device.battery}%</span>
                            </div>
                            <Progress value={device.battery} className="h-2" />
                            <div className="flex justify-between text-sm">
                              <span>Status</span>
                              <span className={device.battery > 20 ? "text-green-500" : "text-red-500"}>
                                {device.battery > 20 ? "Good" : "Low Battery"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </TabsContent>

        {/* Alerts Tab */}
        <TabsContent value="alerts" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Device Alerts
                </CardTitle>
                <CardDescription>
                  Recent alerts and issues from connected devices
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg border border-red-200 bg-red-50 dark:bg-red-950/20">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <span className="font-medium text-red-700 dark:text-red-300">Device Disconnected</span>
                      <Badge className="bg-red-500/10 text-red-600">Critical</Badge>
                    </div>
                    <p className="text-sm text-red-600 dark:text-red-400">
                      Home Monitor has been disconnected for 2 hours. Check power connection.
                    </p>
                    <p className="text-xs text-red-500 mt-1">2 hours ago</p>
                  </div>
                  
                  <div className="p-4 rounded-lg border border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Battery className="h-4 w-4 text-yellow-500" />
                      <span className="font-medium text-yellow-700 dark:text-yellow-300">Low Battery Warning</span>
                      <Badge className="bg-yellow-500/10 text-yellow-600">Medium</Badge>
                    </div>
                    <p className="text-sm text-yellow-600 dark:text-yellow-400">
                      Jesby Eliza's Phone battery is at 15%. Consider charging soon.
                    </p>
                    <p className="text-xs text-yellow-500 mt-1">30 minutes ago</p>
                  </div>
                  
                  <div className="p-4 rounded-lg border border-green-200 bg-green-50 dark:bg-green-950/20">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="font-medium text-green-700 dark:text-green-300">Device Connected</span>
                      <Badge className="bg-green-500/10 text-green-600">Info</Badge>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-400">
                      Jesby Eliza's Watch successfully connected and synced.
                    </p>
                    <p className="text-xs text-green-500 mt-1">1 hour ago</p>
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

export default DeviceStatus;
