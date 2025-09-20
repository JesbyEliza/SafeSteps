import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  MapPin, 
  Clock, 
  Shield, 
  AlertTriangle, 
  Eye, 
  RefreshCw, 
  Navigation,
  Home,
  School,
  Car,
  Play,
  Battery,
  Signal,
  Wifi,
  CheckCircle,
  XCircle,
  History,
  Settings
} from "lucide-react";
import PageTitle from "@/components/layout/PageTitle";

const LocationTracking = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Sample location data
  const currentLocation = {
    address: "Lincoln Elementary School, 123 School St, San Francisco, CA",
    coordinates: "37.7749, -122.4194",
    accuracy: "3 meters",
    timestamp: "2 minutes ago",
    status: "safe",
    battery: 85,
    signal: "strong"
  };

  const locationHistory = [
    {
      id: 1,
      location: "Home - 456 Oak Avenue",
      time: "7:30 AM",
      duration: "45 minutes",
      status: "safe",
      icon: Home
    },
    {
      id: 2,
      location: "School - Lincoln Elementary",
      time: "8:15 AM",
      duration: "4 hours 30 minutes",
      status: "safe",
      icon: School
    },
    {
      id: 3,
      location: "Playground - Central Park",
      time: "12:45 PM",
      duration: "1 hour 15 minutes",
      status: "safe",
      icon: Play
    },
    {
      id: 4,
      location: "Library - Downtown Branch",
      time: "2:00 PM",
      duration: "2 hours",
      status: "safe",
      icon: School
    }
  ];

  const safetyZones = [
    {
      id: 1,
      name: "Home",
      radius: "100m",
      status: "active",
      alerts: 0,
      icon: Home,
      color: "green"
    },
    {
      id: 2,
      name: "School",
      radius: "200m",
      status: "active",
      alerts: 0,
      icon: School,
      color: "blue"
    },
    {
      id: 3,
      name: "Playground",
      radius: "150m",
      status: "active",
      alerts: 1,
      icon: Play,
      color: "yellow"
    }
  ];

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdate(new Date());
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="space-y-8 pb-10">
      <PageTitle 
        title="Location Tracking" 
        subtitle="Monitor Jesby Eliza's location in real-time with advanced safety features" 
      />
      
      {/* Current Location Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-blue-200 dark:border-blue-800">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-xl">Current Location</CardTitle>
                  <CardDescription>Last updated {currentLocation.timestamp}</CardDescription>
                </div>
              </div>
              <Button 
                onClick={handleRefresh} 
                disabled={isLoading}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">Address</h4>
                  <p className="text-lg font-medium">{currentLocation.address}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">Coordinates</h4>
                  <p className="font-mono text-sm">{currentLocation.coordinates}</p>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">Accuracy</h4>
                  <p className="text-sm">{currentLocation.accuracy}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Status</span>
                  <Badge className="bg-green-500/10 text-green-600 border-green-200">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Safe
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Device Battery</span>
                    <span>{currentLocation.battery}%</span>
                  </div>
                  <Progress value={currentLocation.battery} className="h-2" />
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span>Signal Strength</span>
                  <div className="flex items-center gap-1">
                    <Signal className="h-4 w-4 text-green-500" />
                    <span className="capitalize">{currentLocation.signal}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs for different views */}
      <Tabs defaultValue="history" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="h-4 w-4" />
            Location History
          </TabsTrigger>
          <TabsTrigger value="zones" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Safety Zones
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Location History Tab */}
        <TabsContent value="history" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-500" />
                  Recent Locations
                </CardTitle>
                <CardDescription>
                  Track Jesby Eliza's movement history for the past 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {locationHistory.map((location, index) => (
                    <motion.div
                      key={location.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center p-4 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center mr-4">
                        <location.icon className="h-5 w-5 text-blue-500" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{location.location}</h4>
                        <p className="text-sm text-muted-foreground">
                          {location.time} • {location.duration}
                        </p>
                      </div>
                      <Badge className="bg-green-500/10 text-green-600 border-green-200">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {location.status}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Safety Zones Tab */}
        <TabsContent value="zones" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-500" />
                  Safety Zones
                </CardTitle>
                <CardDescription>
                  Manage safe areas where Jesby Eliza can move freely
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {safetyZones.map((zone, index) => (
                    <motion.div
                      key={zone.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="p-4 rounded-lg border border-border/50 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <zone.icon className={`h-5 w-5 text-${zone.color}-500`} />
                          <h4 className="font-medium">{zone.name}</h4>
                        </div>
                        <Badge className={`bg-${zone.color}-500/10 text-${zone.color}-600 border-${zone.color}-200`}>
                          {zone.status}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Radius</span>
                          <span>{zone.radius}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Alerts Today</span>
                          <span className={zone.alerts > 0 ? "text-red-500" : "text-green-500"}>
                            {zone.alerts}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-500" />
                  Location Settings
                </CardTitle>
                <CardDescription>
                  Configure location tracking preferences and privacy settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div>
                      <h4 className="font-medium">Real-time Tracking</h4>
                      <p className="text-sm text-muted-foreground">Enable continuous location monitoring</p>
                    </div>
                    <Button variant="outline" size="sm">Enabled</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div>
                      <h4 className="font-medium">Location History</h4>
                      <p className="text-sm text-muted-foreground">Store location data for 30 days</p>
                    </div>
                    <Button variant="outline" size="sm">Enabled</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div>
                      <h4 className="font-medium">Geofencing Alerts</h4>
                      <p className="text-sm text-muted-foreground">Get notified when entering/leaving zones</p>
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

export default LocationTracking;
