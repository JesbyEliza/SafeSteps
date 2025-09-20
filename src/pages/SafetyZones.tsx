import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  MapPin, 
  Plus, 
  Edit, 
  Trash2, 
  Shield, 
  Home, 
  School, 
  Car, 
  Play, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Settings,
  Navigation
} from "lucide-react";
import PageTitle from "@/components/layout/PageTitle";

const SafetyZones = () => {
  const [zones, setZones] = useState([
    {
      id: 1,
      name: "Home",
      type: "home",
      address: "456 Oak Avenue, San Francisco, CA",
      radius: 100,
      isActive: true,
      alerts: 0,
      lastAlert: null,
      icon: Home,
      color: "green",
      coordinates: "37.7749, -122.4194"
    },
    {
      id: 2,
      name: "School",
      type: "school",
      address: "Lincoln Elementary School, 123 School St",
      radius: 200,
      isActive: true,
      alerts: 2,
      lastAlert: "2 hours ago",
      icon: School,
      color: "blue",
      coordinates: "37.7849, -122.4094"
    },
    {
      id: 3,
      name: "Playground",
      type: "playground",
      address: "Central Park Playground, 789 Park Ave",
      radius: 150,
      isActive: true,
      alerts: 1,
      lastAlert: "1 day ago",
      icon: Play,
      color: "yellow",
      coordinates: "37.7649, -122.4294"
    },
    {
      id: 4,
      name: "Grandma's House",
      type: "family",
      address: "321 Pine Street, San Francisco, CA",
      radius: 80,
      isActive: false,
      alerts: 0,
      lastAlert: null,
      icon: Home,
      color: "purple",
      coordinates: "37.7549, -122.4394"
    }
  ]);

  const [showAddZone, setShowAddZone] = useState(false);
  const [editingZone, setEditingZone] = useState(null);

  const zoneTypes = [
    { value: "home", label: "Home", icon: Home, color: "green" },
    { value: "school", label: "School", icon: School, color: "blue" },
    { value: "playground", label: "Playground", icon: Play, color: "yellow" },
    { value: "family", label: "Family", icon: Users, color: "purple" },
    { value: "other", label: "Other", icon: MapPin, color: "gray" }
  ];

  const toggleZone = (zoneId) => {
    setZones(zones.map(zone => 
      zone.id === zoneId ? { ...zone, isActive: !zone.isActive } : zone
    ));
  };

  const deleteZone = (zoneId) => {
    setZones(zones.filter(zone => zone.id !== zoneId));
  };

  const getZoneIcon = (type) => {
    const zoneType = zoneTypes.find(t => t.value === type);
    return zoneType ? zoneType.icon : MapPin;
  };

  const getZoneColor = (type) => {
    const zoneType = zoneTypes.find(t => t.value === type);
    return zoneType ? zoneType.color : "gray";
  };

  return (
    <div className="space-y-8 pb-10">
      <PageTitle 
        title="Safety Zones" 
        subtitle="Define safe areas and monitor Jesby Eliza's movement within designated zones" 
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
                  <p className="text-sm font-medium text-muted-foreground">Total Zones</p>
                  <p className="text-2xl font-bold">{zones.length}</p>
                </div>
                <Shield className="h-8 w-8 text-blue-500" />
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
                  <p className="text-sm font-medium text-muted-foreground">Active Zones</p>
                  <p className="text-2xl font-bold text-green-600">
                    {zones.filter(z => z.isActive).length}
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
                  <p className="text-sm font-medium text-muted-foreground">Alerts Today</p>
                  <p className="text-2xl font-bold text-orange-600">
                    {zones.reduce((sum, zone) => sum + zone.alerts, 0)}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-orange-500" />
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
                  <p className="text-sm font-medium text-muted-foreground">Coverage</p>
                  <p className="text-2xl font-bold text-blue-600">98%</p>
                </div>
                <Navigation className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Add Zone Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Manage Safety Zones</h3>
                <p className="text-sm text-muted-foreground">
                  Add new zones or modify existing ones to ensure complete coverage
                </p>
              </div>
              <Button onClick={() => setShowAddZone(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Zone
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Zones List */}
      <div className="space-y-4">
        {zones.map((zone, index) => {
          const ZoneIcon = getZoneIcon(zone.type);
          const color = getZoneColor(zone.type);
          
          return (
            <motion.div
              key={zone.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`border-${color}-200 dark:border-${color}-800`}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`h-12 w-12 rounded-full bg-${color}-500/10 flex items-center justify-center`}>
                        <ZoneIcon className={`h-6 w-6 text-${color}-500`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{zone.name}</h3>
                          <Badge className={`bg-${color}-500/10 text-${color}-600 border-${color}-200`}>
                            {zone.type}
                          </Badge>
                          <Badge 
                            variant={zone.isActive ? "default" : "secondary"}
                            className={zone.isActive ? "bg-green-500/10 text-green-600" : ""}
                          >
                            {zone.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{zone.address}</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Radius:</span>
                            <span className="ml-1 font-medium">{zone.radius}m</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Alerts:</span>
                            <span className={`ml-1 font-medium ${zone.alerts > 0 ? 'text-red-500' : 'text-green-500'}`}>
                              {zone.alerts}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Last Alert:</span>
                            <span className="ml-1 font-medium">
                              {zone.lastAlert || "None"}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Coordinates:</span>
                            <span className="ml-1 font-mono text-xs">{zone.coordinates}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={zone.isActive}
                        onCheckedChange={() => toggleZone(zone.id)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditingZone(zone)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteZone(zone.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Add Zone Modal */}
      {showAddZone && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowAddZone(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background p-6 rounded-lg w-full max-w-md mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Add New Safety Zone</h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="zoneName">Zone Name</Label>
                <Input id="zoneName" placeholder="Enter zone name" />
              </div>
              <div>
                <Label htmlFor="zoneAddress">Address</Label>
                <Input id="zoneAddress" placeholder="Enter full address" />
              </div>
              <div>
                <Label htmlFor="zoneRadius">Radius (meters)</Label>
                <Input id="zoneRadius" type="number" placeholder="100" />
              </div>
              <div className="flex gap-2 pt-4">
                <Button onClick={() => setShowAddZone(false)} className="flex-1">
                  Cancel
                </Button>
                <Button className="flex-1">
                  Add Zone
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default SafetyZones;
