import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaArrowRight, FaArrowLeft, FaCheckCircle, FaExclamationTriangle, FaPhone, FaSync, 
  FaSearch, FaTimes, FaFilter, FaCheck, FaBell, FaShieldAlt, FaChild, FaHeartbeat,
  FaMapMarkerAlt, FaClock, FaUser, FaAlertCircle, FaInfoCircle, FaEye, FaPlay, FaPause,
  FaStop, FaVolumeUp, FaVolumeMute, FaWifi, FaSignal, FaBatteryFull, FaCog, FaHistory,
  FaDownload, FaShare, FaTrash, FaEdit, FaPlus, FaMinus, FaExpand, FaCompress
} from 'react-icons/fa';
import '../styles/healthPages.css';

// Child safety alert types and categories
const SAFETY_ALERTS = [
  { id: 1, name: "Location Alert", category: "Location", urgency: "high", description: "Child has left designated safe area" },
  { id: 2, name: "Health Emergency", category: "Health", urgency: "critical", description: "Child experiencing severe health symptoms" },
  { id: 3, name: "Screen Time Limit", category: "Digital", urgency: "medium", description: "Exceeded daily screen time allowance" },
  { id: 4, name: "Unknown Contact", category: "Communication", urgency: "high", description: "Child contacted by unknown person" },
  { id: 5, name: "Late Return", category: "Schedule", urgency: "medium", description: "Child not returned at expected time" },
  { id: 6, name: "Device Offline", category: "Device", urgency: "medium", description: "Child's safety device is offline" },
  { id: 7, name: "Suspicious Activity", category: "Security", urgency: "high", description: "Unusual activity detected around child" },
  { id: 8, name: "Weather Alert", category: "Environment", urgency: "medium", description: "Severe weather conditions in child's area" },
  { id: 9, name: "Medication Reminder", category: "Health", urgency: "low", description: "Child missed scheduled medication" },
  { id: 10, name: "Study Break", category: "Education", urgency: "low", description: "Child has been studying for too long" },
  { id: 11, name: "Sleep Schedule", category: "Health", urgency: "low", description: "Child not following proper sleep schedule" },
  { id: 12, name: "Emergency Contact", category: "Communication", urgency: "critical", description: "Emergency contact activated" }
];

// Define steps for the safety alert system
const STEPS = [
  "Alert Configuration",
  "Safety Rules Setup",
  "Emergency Contacts",
  "Monitoring Dashboard"
];

const SafetyAlertSystem: React.FC = () => {
  // State variables
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAlerts, setSelectedAlerts] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [childName, setChildName] = useState<string>("");
  const [childAge, setChildAge] = useState<string>("");
  const [alertSettings, setAlertSettings] = useState<any>({});
  const [emergencyContacts, setEmergencyContacts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [filterCategory, setFilterCategory] = useState<string>("");
  const [filterUrgency, setFilterUrgency] = useState<string>("");
  const [activeAlerts, setActiveAlerts] = useState<any[]>([]);
  
  // Real-time monitoring states
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [deviceStatus, setDeviceStatus] = useState({
    battery: 85,
    signal: 'strong',
    wifi: true,
    lastSeen: new Date()
  });
  const [liveAlerts, setLiveAlerts] = useState<any[]>([]);
  const [recordingData, setRecordingData] = useState<any[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const alertSoundRef = useRef<HTMLAudioElement | null>(null);

  // Toggle alert selection
  const toggleAlert = (alertId: number) => {
    if (selectedAlerts.includes(alertId)) {
      setSelectedAlerts(selectedAlerts.filter(id => id !== alertId));
    } else {
      setSelectedAlerts([...selectedAlerts, alertId]);
    }
  };

  // Progress bar animation during analysis
  // Real-time monitoring effects
  useEffect(() => {
    // Update current time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Real-time alert monitoring
    if (isMonitoring) {
      intervalRef.current = setInterval(() => {
        // Simulate random alerts
        if (Math.random() < 0.1) { // 10% chance every 2 seconds
          const alertTypes = ['location', 'temperature', 'heart_rate', 'fall_detection', 'panic_button'];
          const randomType = alertTypes[Math.floor(Math.random() * alertTypes.length)];
          
          const newAlert = {
            id: Date.now(),
            type: randomType,
            message: `Alert: ${randomType.replace('_', ' ').toUpperCase()} detected`,
            severity: Math.random() < 0.3 ? 'high' : 'medium',
            timestamp: new Date(),
            location: { lat: 40.7128, lng: -74.0060 },
            childId: childName || 'Unknown'
          };
          
          setLiveAlerts(prev => [newAlert, ...prev.slice(0, 9)]); // Keep last 10 alerts
          setActiveAlerts(prev => [newAlert, ...prev]);
          
          // Play alert sound if enabled
          if (alertSettings.soundEnabled && alertSoundRef.current) {
            alertSoundRef.current.play().catch(console.error);
          }
        }

        // Update device status
        setDeviceStatus(prev => ({
          ...prev,
          battery: Math.max(0, prev.battery - 0.1),
          lastSeen: new Date()
        }));

        // Add to recording data if recording
        if (isRecording) {
          setRecordingData(prev => [...prev, {
            timestamp: new Date(),
            alerts: liveAlerts.length,
            deviceStatus: { ...deviceStatus }
          }]);
        }
      }, 2000);
    }

    return () => {
      clearInterval(timeInterval);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isMonitoring, isRecording, alertSettings.soundEnabled, childName, liveAlerts.length, deviceStatus]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 95) {
            clearInterval(interval);
            return 95;
          }
          return prev + 5;
        });
      }, 150);
    } else if (analysisProgress > 0) {
      setAnalysisProgress(100);
      setTimeout(() => setAnalysisProgress(0), 500);
    }
    
    return () => clearInterval(interval);
  }, [isLoading]);

  // Real-time monitoring functions
  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
    if (!isMonitoring) {
      // Initialize with sample data
      setLiveAlerts([
        {
          id: 1,
          type: 'location',
          message: 'Child entered school zone',
          severity: 'low',
          timestamp: new Date(Date.now() - 300000),
          location: { lat: 40.7128, lng: -74.0060 },
          childId: childName || 'Unknown'
        }
      ]);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setRecordingData([]);
    }
  };

  const clearAlert = (alertId: number) => {
    setLiveAlerts(prev => prev.filter(alert => alert.id !== alertId));
    setActiveAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const clearAllAlerts = () => {
    setLiveAlerts([]);
    setActiveAlerts([]);
  };

  const exportAlertData = () => {
    const data = {
      childInfo: { name: childName, age: childAge },
      alertSettings,
      emergencyContacts,
      liveAlerts,
      recordingData,
      deviceStatus,
      exportDate: new Date()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `safety-alert-data-${childName || 'child'}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateAlertSettings = (setting: string, value: boolean) => {
    setAlertSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  // Handle next button click
  const handleNext = () => {
    if (currentStep === 0 && (!childName || !childAge)) {
      alert("Please fill in all child information to continue.");
      return;
    }

    if (currentStep === 1 && selectedAlerts.length === 0) {
      alert("Please select at least one safety alert to continue.");
      return;
    }

    if (currentStep === 2) {
      setIsLoading(true);
      // Simulate API call to configure safety system
      setTimeout(() => {
        setIsLoading(false);
        // Generate some mock active alerts
        const mockAlerts = [
          {
            id: 1,
            type: "Location Alert",
            message: `${childName} has left the designated safe zone`,
            timestamp: new Date(),
            status: "active",
            urgency: "high"
          },
          {
            id: 2,
            type: "Screen Time Limit",
            message: `${childName} has exceeded 2 hours of screen time today`,
            timestamp: new Date(Date.now() - 30 * 60 * 1000),
            status: "warning",
            urgency: "medium"
          }
        ];
        setActiveAlerts(mockAlerts);
      }, 2000);
    }

    setCurrentStep(currentStep + 1);
  };

  // Handle previous button click
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setSelectedAlerts([]);
    setSearchQuery("");
    setChildName("");
    setChildAge("");
    setAlertSettings({});
    setEmergencyContacts([]);
    setActiveAlerts([]);
  };

  // Helper function to get alert name by ID
  const getAlertName = (id: number) => {
    const alert = SAFETY_ALERTS.find(a => a.id === id);
    return alert ? alert.name : "";
  };

  // Filter alerts based on search query, category, and urgency
  const filteredAlerts = SAFETY_ALERTS.filter(alert => 
    (alert.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
     alert.description.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (filterCategory === "" || alert.category === filterCategory) &&
    (filterUrgency === "" || alert.urgency === filterUrgency)
  );

  // Get unique categories for filtering
  const alertCategories = [...new Set(SAFETY_ALERTS.map(a => a.category))].sort();

  // Get urgency color
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'low': return 'text-green-500 bg-green-100 dark:bg-green-900/30';
      case 'medium': return 'text-amber-500 bg-amber-100 dark:bg-amber-900/30';
      case 'high': return 'text-red-500 bg-red-100 dark:bg-red-900/30';
      case 'critical': return 'text-red-600 bg-red-200 dark:bg-red-900/50';
      default: return 'text-blue-500 bg-blue-100 dark:bg-blue-900/30';
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl animate-fadeIn">
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gradient-primary flex items-center gap-3">
              <FaShieldAlt className="h-8 w-8 text-red-500" />
              Safety Alert System
            </h1>
            <p className="text-muted-foreground mt-2">
              Configure comprehensive safety monitoring and alerts for your child's protection
            </p>
          </div>
          {currentStep > 0 && (
            <button 
              className="flex items-center text-sm px-4 py-2 border border-card-border rounded-lg hover:bg-card-alt transition-colors"
              onClick={handleRestart}
            >
              <FaArrowLeft className="mr-2" /> Start Over
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="progress-container h-2">
            <div 
              className="progress-primary" 
              style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-3">
            {STEPS.map((step, index) => (
              <span 
                key={step} 
                className={`px-3 py-1 rounded-full text-xs ${
                  currentStep >= index 
                    ? "bg-primary/20 text-primary-light font-medium" 
                    : "text-muted"
                }`}
              >
                {step}
              </span>
            ))}
          </div>
        </div>

        {/* Content Area with enhanced styling */}
        <div className="health-card p-6 rounded-xl shadow-lg border border-card-border">
          {/* Step 1: Child Information */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="border-b border-card-border pb-4 mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaChild className="h-5 w-5 text-red-500" />
                  Child Information
                </h2>
                <p className="text-muted mt-2">
                  Provide basic information about your child to customize the safety alert system.
                </p>
              </div>

              <div className="bg-card-bg-alt rounded-xl p-6 border border-card-border space-y-6">
                <div className="w-full">
                  <label className="block mb-2 font-medium">Child's Name</label>
                  <input 
                    className="w-full p-3 border border-card-border rounded-lg bg-card-bg focus:border-primary focus:outline-none transition-colors"
                    placeholder="Enter your child's name" 
                    value={childName} 
                    onChange={(e) => setChildName(e.target.value)}
                  />
                </div>
                
                <div className="w-full">
                  <label className="block mb-2 font-medium">Child's Age</label>
                  <select
                    className="w-full p-3 border border-card-border rounded-lg bg-card-bg focus:border-primary focus:outline-none transition-colors"
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                  >
                    <option value="">Select age range</option>
                    <option value="0-2">0-2 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="6-10">6-10 years</option>
                    <option value="11-13">11-13 years</option>
                    <option value="14-17">14-17 years</option>
                  </select>
                </div>
              </div>

              <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/30 rounded-lg p-4 flex items-start gap-3">
                <FaInfoCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-red-700 dark:text-red-400">Safety First</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    This system helps monitor your child's safety through various alerts and notifications. 
                    All data is processed securely and locally on your device.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Alert Configuration */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="border-b border-card-border pb-4 mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaBell className="h-5 w-5 text-red-500" />
                  Select Safety Alerts
                </h2>
                <p className="text-muted mt-2">
                  Choose which safety alerts you want to enable for your child's protection.
                </p>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-grow">
                  <input
                    className="w-full p-3 pl-10 border border-card-border rounded-lg bg-card-bg-alt focus:border-primary focus:outline-none transition-colors"
                    placeholder="Search alerts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" />
                </div>
                
                <div className="w-full md:w-48">
                  <select
                    className="w-full p-3 border border-card-border rounded-lg bg-card-bg-alt focus:border-primary focus:outline-none transition-colors"
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <option value="">All Categories</option>
                    {alertCategories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div className="w-full md:w-48">
                  <select
                    className="w-full p-3 border border-card-border rounded-lg bg-card-bg-alt focus:border-primary focus:outline-none transition-colors"
                    value={filterUrgency}
                    onChange={(e) => setFilterUrgency(e.target.value)}
                  >
                    <option value="">All Urgency</option>
                    <option value="low">Low Urgency</option>
                    <option value="medium">Medium Urgency</option>
                    <option value="high">High Urgency</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>

              <div className="bg-card-bg-alt rounded-xl p-6 border border-card-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredAlerts.map(alert => (
                    <div 
                      key={alert.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedAlerts.includes(alert.id) 
                          ? "border-primary bg-primary/10" 
                          : "border-card-border bg-card-bg hover:border-primary/50"
                      } hover:shadow-md`}
                      onClick={() => toggleAlert(alert.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="font-medium">{alert.name}</span>
                          <span className="text-xs text-muted mt-1">{alert.description}</span>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                            selectedAlerts.includes(alert.id)
                              ? "bg-primary border-primary"
                              : "border-card-border"
                          }`}>
                            {selectedAlerts.includes(alert.id) && (
                              <FaCheck className="text-white text-xs" />
                            )}
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full ${getUrgencyColor(alert.urgency)}`}>
                            {alert.urgency}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {filteredAlerts.length === 0 && (
                  <div className="p-8 text-center">
                    <p className="text-muted">No alerts found matching your search.</p>
                    <button 
                      className="mt-3 text-primary-light bg-primary/10 px-4 py-2 rounded-lg hover:bg-primary/20 transition-colors"
                      onClick={() => {
                        setSearchQuery("");
                        setFilterCategory("");
                        setFilterUrgency("");
                      }}
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>

              {selectedAlerts.length > 0 && (
                <div className="mt-6 bg-card-bg rounded-xl p-5 border border-card-border">
                  <h3 className="font-medium mb-3">Selected Alerts ({selectedAlerts.length})</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAlerts.map(id => (
                      <span 
                        key={id} 
                        className="health-tag tag-primary flex items-center"
                      >
                        {getAlertName(id)}
                        <button 
                          className="ml-2 text-primary-light bg-primary/20 rounded-full w-5 h-5 flex items-center justify-center hover:bg-primary/30 transition-colors" 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleAlert(id);
                          }}
                        >
                          <FaTimes className="text-xs" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Emergency Contacts */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="border-b border-card-border pb-4 mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaPhone className="h-5 w-5 text-red-500" />
                  Emergency Contacts
                </h2>
                <p className="text-muted mt-2">
                  Set up emergency contacts who will be notified in case of critical alerts.
                </p>
              </div>

              <div className="bg-card-bg-alt rounded-xl p-6 border border-card-border space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 font-medium">Primary Contact Name</label>
                    <input 
                      className="w-full p-3 border border-card-border rounded-lg bg-card-bg focus:border-primary focus:outline-none transition-colors"
                      placeholder="Enter name"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 font-medium">Phone Number</label>
                    <input 
                      className="w-full p-3 border border-card-border rounded-lg bg-card-bg focus:border-primary focus:outline-none transition-colors"
                      placeholder="Enter phone number"
                      type="tel"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 font-medium">Secondary Contact Name</label>
                    <input 
                      className="w-full p-3 border border-card-border rounded-lg bg-card-bg focus:border-primary focus:outline-none transition-colors"
                      placeholder="Enter name"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 font-medium">Phone Number</label>
                    <input 
                      className="w-full p-3 border border-card-border rounded-lg bg-card-bg focus:border-primary focus:outline-none transition-colors"
                      placeholder="Enter phone number"
                      type="tel"
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 font-medium">Pediatrician Contact</label>
                  <input 
                    className="w-full p-3 border border-card-border rounded-lg bg-card-bg focus:border-primary focus:outline-none transition-colors"
                    placeholder="Enter pediatrician's phone number"
                    type="tel"
                  />
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/30 rounded-lg p-4 flex items-start gap-3">
                <FaExclamationTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-amber-700 dark:text-amber-400">Emergency Protocol</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    In case of critical alerts, the system will automatically contact your emergency contacts 
                    and provide them with your child's location and alert details.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Real-time Monitoring Dashboard */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="border-b border-card-border pb-4 mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaEye className="h-5 w-5 text-red-500" />
                  Real-time Safety Monitoring Dashboard
                </h2>
                <p className="text-muted mt-2">
                  Monitor your child's safety status and active alerts in real-time with live data tracking.
                </p>
              </div>

              {isLoading ? (
                <div className="py-12 text-center">
                  <div className="w-full progress-container mb-6">
                    <div className="progress-primary" style={{ width: `${analysisProgress}%` }}></div>
                  </div>
                  <div className="loading-spinner mx-auto mb-6"></div>
                  <p className="font-medium text-lg">Setting up your safety monitoring system...</p>
                  <p className="text-muted mt-3">Configuring alerts and emergency contacts</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Real-time Controls */}
                  <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={toggleMonitoring}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium ${
                          isMonitoring 
                            ? 'bg-red-500 hover:bg-red-600 text-white' 
                            : 'bg-green-500 hover:bg-green-600 text-white'
                        }`}
                      >
                        {isMonitoring ? <FaStop className="h-4 w-4" /> : <FaPlay className="h-4 w-4" />}
                        {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
                      </button>
                      
                      <button
                        onClick={toggleRecording}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium border ${
                          isRecording 
                            ? 'bg-red-50 border-red-200 text-red-700' 
                            : 'bg-white border-gray-300 text-gray-700'
                        }`}
                        disabled={!isMonitoring}
                      >
                        {isRecording ? <FaStop className="h-4 w-4" /> : <FaPlay className="h-4 w-4" />}
                        {isRecording ? 'Stop Recording' : 'Start Recording'}
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button onClick={exportAlertData} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 text-sm">
                        <FaDownload className="h-4 w-4" />
                        Export Data
                      </button>
                      <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 text-sm">
                        <FaShare className="h-4 w-4" />
                        Share
                      </button>
                    </div>
                  </div>

                  {/* Current Time and Device Status */}
                  <div className="flex items-center justify-between p-4 bg-card-bg-alt rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <FaClock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{currentTime.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaBatteryFull className="h-4 w-4 text-green-500" />
                        <span className="text-sm">{deviceStatus.battery.toFixed(0)}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaWifi className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Connected</span>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Last seen: {deviceStatus.lastSeen.toLocaleTimeString()}
                    </div>
                  </div>

                  {/* Safety Status Overview */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/30 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                          <FaCheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-green-700 dark:text-green-400">Safety Status</h3>
                          <p className="text-sm text-muted-foreground">
                            {isMonitoring ? 'Monitoring Active' : 'System Ready'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/30 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                          <FaBell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-blue-700 dark:text-blue-400">Live Alerts</h3>
                          <p className="text-sm text-muted-foreground">{liveAlerts.length} alerts</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/30 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center">
                          <FaHistory className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-orange-700 dark:text-orange-400">Total Alerts</h3>
                          <p className="text-sm text-muted-foreground">{activeAlerts.length} total</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/30 rounded-lg p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-purple-100 dark:bg-purple-900/50 flex items-center justify-center">
                          <FaShieldAlt className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <h3 className="font-medium text-purple-700 dark:text-purple-400">Protection</h3>
                          <p className="text-sm text-muted-foreground">Maximum security</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Live Alerts Feed */}
                  <div className="bg-card-bg-alt rounded-xl p-6 border border-card-border">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <FaBell className="h-5 w-5 text-red-500" />
                        Live Alerts Feed
                        {isRecording && (
                          <div className="flex items-center gap-1 text-green-600 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            Recording
                          </div>
                        )}
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={clearAllAlerts}
                          className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
                        >
                          <FaTrash className="h-3 w-3" />
                          Clear All
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {liveAlerts.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <FaBell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>No live alerts. Start monitoring to see real-time alerts.</p>
                        </div>
                      ) : (
                        <AnimatePresence>
                          {liveAlerts.map((alert) => (
                            <motion.div
                              key={alert.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -20 }}
                              className={`p-4 rounded-lg border-l-4 ${
                                alert.severity === 'high' ? 'border-red-500 bg-red-50 dark:bg-red-950/30' :
                                alert.severity === 'medium' ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30' :
                                'border-yellow-500 bg-yellow-50 dark:bg-yellow-950/30'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-medium capitalize">{alert.type.replace('_', ' ')}</h4>
                                    <Badge className={`text-xs ${getUrgencyColor(alert.severity)}`}>
                                      {alert.severity}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground mb-1">{alert.message}</p>
                                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                    <span>{alert.timestamp.toLocaleTimeString()}</span>
                                    <span>Child: {alert.childId}</span>
                                    <span>Location: {alert.location.lat.toFixed(2)}, {alert.location.lng.toFixed(2)}</span>
                                  </div>
                                </div>
                                <button
                                  onClick={() => clearAlert(alert.id)}
                                  className="text-muted-foreground hover:text-red-600 p-1"
                                >
                                  <FaTimes className="h-4 w-4" />
                                </button>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      )}
                    </div>
                  </div>

                  {/* Alert Settings */}
                  <div className="bg-card-bg-alt rounded-xl p-6 border border-card-border">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <FaCog className="h-5 w-5" />
                      Alert Settings
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={alertSettings.soundEnabled}
                            onChange={(e) => updateAlertSettings('soundEnabled', e.target.checked)}
                            className="rounded"
                          />
                          <span className="text-sm">Sound Alerts</span>
                          <FaVolumeUp className="h-4 w-4 text-muted-foreground" />
                        </label>
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={alertSettings.vibrationEnabled}
                            onChange={(e) => updateAlertSettings('vibrationEnabled', e.target.checked)}
                            className="rounded"
                          />
                          <span className="text-sm">Vibration</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={alertSettings.pushNotifications}
                            onChange={(e) => updateAlertSettings('pushNotifications', e.target.checked)}
                            className="rounded"
                          />
                          <span className="text-sm">Push Notifications</span>
                        </label>
                      </div>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={alertSettings.emailAlerts}
                            onChange={(e) => updateAlertSettings('emailAlerts', e.target.checked)}
                            className="rounded"
                          />
                          <span className="text-sm">Email Alerts</span>
                        </label>
                        <label className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={alertSettings.smsAlerts}
                            onChange={(e) => updateAlertSettings('smsAlerts', e.target.checked)}
                            className="rounded"
                          />
                          <span className="text-sm">SMS Alerts</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Safety Tips */}
                  <div className="bg-card-bg-alt rounded-xl p-6 border border-card-border">
                    <h3 className="text-lg font-semibold mb-4">Safety Tips for Parents</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <h4 className="font-medium text-red-600 dark:text-red-400">Emergency Preparedness</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Keep emergency contacts updated</li>
                          <li>• Test alert system regularly</li>
                          <li>• Ensure child knows emergency procedures</li>
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-medium text-blue-600 dark:text-blue-400">Digital Safety</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Monitor screen time limits</li>
                          <li>• Review app permissions regularly</li>
                          <li>• Teach responsible device usage</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            className={`flex items-center border border-card-border px-4 py-3 rounded-lg ${
              currentStep === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-card-alt'
            }`}
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            <FaArrowLeft className="mr-2" /> Back
          </button>
          
          {currentStep < STEPS.length - 1 && (
            <button
              className="btn-primary flex items-center px-6 py-3 rounded-lg"
              onClick={handleNext}
              disabled={isLoading || (currentStep === 0 && (!childName || !childAge)) || (currentStep === 1 && selectedAlerts.length === 0)}
            >
              {isLoading ? (
                <>
                  <FaSync className="mr-2 animate-spin" /> Setting up...
                </>
              ) : (
                <>
                  {currentStep === STEPS.length - 2 ? "Complete Setup" : "Next"} <FaArrowRight className="ml-2" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SafetyAlertSystem;
