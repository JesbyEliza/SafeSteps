import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaArrowRight, FaArrowLeft, FaCheckCircle, FaNotesMedical, FaInfoCircle, 
  FaExclamationTriangle, FaPhone, FaSyncAlt, FaSearch, FaTimes, FaFilter, 
  FaCheck, FaUserMd, FaRegLightbulb, FaPlus, FaQuestionCircle, FaChild, FaHeartbeat,
  FaThermometerHalf, FaTint, FaWeight, FaRuler, FaClock, FaBell, FaChartLine,
  FaPlay, FaPause, FaStop, FaDownload, FaShare, FaHistory, FaArrowUp
} from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import '../styles/healthPages.css';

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

// Child-specific symptoms and health indicators
const CHILD_SYMPTOMS = [
  { id: 1, name: "Fever", category: "General", ageGroup: "All Ages", urgency: "medium" },
  { id: 2, name: "Cough", category: "Respiratory", ageGroup: "All Ages", urgency: "low" },
  { id: 3, name: "Runny Nose", category: "ENT", ageGroup: "All Ages", urgency: "low" },
  { id: 4, name: "Vomiting", category: "Gastrointestinal", ageGroup: "All Ages", urgency: "medium" },
  { id: 5, name: "Diarrhea", category: "Gastrointestinal", ageGroup: "All Ages", urgency: "medium" },
  { id: 6, name: "Rash", category: "Dermatological", ageGroup: "All Ages", urgency: "medium" },
  { id: 7, name: "Difficulty Breathing", category: "Respiratory", ageGroup: "All Ages", urgency: "high" },
  { id: 8, name: "Lethargy", category: "General", ageGroup: "All Ages", urgency: "high" },
  { id: 9, name: "Loss of Appetite", category: "General", ageGroup: "All Ages", urgency: "low" },
  { id: 10, name: "Ear Pain", category: "ENT", ageGroup: "All Ages", urgency: "medium" },
  { id: 11, name: "Headache", category: "Neurological", ageGroup: "5+ Years", urgency: "medium" },
  { id: 12, name: "Sore Throat", category: "ENT", ageGroup: "All Ages", urgency: "low" },
  { id: 13, name: "Abdominal Pain", category: "Gastrointestinal", ageGroup: "All Ages", urgency: "medium" },
  { id: 14, name: "Dizziness", category: "Neurological", ageGroup: "5+ Years", urgency: "medium" },
  { id: 15, name: "Nausea", category: "Gastrointestinal", ageGroup: "All Ages", urgency: "low" },
  { id: 16, name: "Chills", category: "General", ageGroup: "All Ages", urgency: "low" },
  { id: 17, name: "Muscle Aches", category: "Musculoskeletal", ageGroup: "5+ Years", urgency: "low" },
  { id: 18, name: "Swelling", category: "General", ageGroup: "All Ages", urgency: "medium" },
  { id: 19, name: "Sneezing", category: "ENT", ageGroup: "All Ages", urgency: "low" },
  { id: 20, name: "Fatigue", category: "General", ageGroup: "All Ages", urgency: "low" }
];

// Define steps for the child health monitoring wizard
const STEPS = [
  "Child Information",
  "Select Symptoms",
  "Health Assessment",
  "Safety Recommendations",
  "Real-time Monitor"
];

const ChildHealthMonitor = () => {
  // State variables
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedSymptoms, setSelectedSymptoms] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [childAge, setChildAge] = useState<string>("");
  const [childGender, setChildGender] = useState<string>("");
  const [symptomDuration, setSymptomDuration] = useState<string>("");
  const [childName, setChildName] = useState<string>("");
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [filterCategory, setFilterCategory] = useState<string>("");
  const [filterUrgency, setFilterUrgency] = useState<string>("");
  
  // Real-time monitoring states
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [vitalSigns, setVitalSigns] = useState({
    temperature: 98.6,
    heartRate: 80,
    bloodPressure: { systolic: 120, diastolic: 80 },
    oxygenSaturation: 98,
    respiratoryRate: 16,
    weight: 0,
    height: 0
  });
  const [healthHistory, setHealthHistory] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingData, setRecordingData] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Toggle symptom selection
  const toggleSymptom = (symptomId: number) => {
    if (selectedSymptoms.includes(symptomId)) {
      setSelectedSymptoms(selectedSymptoms.filter(id => id !== symptomId));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptomId]);
    }
  };

  // Real-time monitoring effects
  useEffect(() => {
    // Update current time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Real-time vital signs simulation
    if (isMonitoring) {
      intervalRef.current = setInterval(() => {
        setVitalSigns(prev => ({
          temperature: Math.round((prev.temperature + (Math.random() - 0.5) * 0.2) * 10) / 10,
          heartRate: Math.round(prev.heartRate + (Math.random() - 0.5) * 4),
          bloodPressure: {
            systolic: Math.round(prev.bloodPressure.systolic + (Math.random() - 0.5) * 6),
            diastolic: Math.round(prev.bloodPressure.diastolic + (Math.random() - 0.5) * 4)
          },
          oxygenSaturation: Math.round(prev.oxygenSaturation + (Math.random() - 0.5) * 2),
          respiratoryRate: Math.round(prev.respiratoryRate + (Math.random() - 0.5) * 2),
          weight: prev.weight,
          height: prev.height
        }));

        // Add to recording data if recording
        if (isRecording) {
          setRecordingData(prev => [...prev, {
            timestamp: new Date(),
            vitalSigns: { ...vitalSigns }
          }]);
        }

        // Check for alerts
        checkHealthAlerts();
      }, 2000);
    }

    return () => {
      clearInterval(timeInterval);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isMonitoring, isRecording, vitalSigns]);

  // Progress bar animation during analysis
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

  // Check for health alerts
  const checkHealthAlerts = () => {
    const newAlerts: any[] = [];
    
    if (vitalSigns.temperature > 100.4) {
      newAlerts.push({
        id: Date.now(),
        type: 'fever',
        message: `High temperature detected: ${vitalSigns.temperature}°F`,
        severity: 'high',
        timestamp: new Date()
      });
    }
    
    if (vitalSigns.heartRate > 120 || vitalSigns.heartRate < 60) {
      newAlerts.push({
        id: Date.now(),
        type: 'heart_rate',
        message: `Abnormal heart rate: ${vitalSigns.heartRate} BPM`,
        severity: 'medium',
        timestamp: new Date()
      });
    }
    
    if (vitalSigns.oxygenSaturation < 95) {
      newAlerts.push({
        id: Date.now(),
        type: 'oxygen',
        message: `Low oxygen saturation: ${vitalSigns.oxygenSaturation}%`,
        severity: 'high',
        timestamp: new Date()
      });
    }
    
    setAlerts(prev => [...prev, ...newAlerts]);
  };

  // Start/stop monitoring
  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
    if (!isMonitoring) {
      // Initialize with some sample data
      setHealthHistory([
        { timestamp: new Date(Date.now() - 3600000), temperature: 98.2, heartRate: 75 },
        { timestamp: new Date(Date.now() - 1800000), temperature: 98.4, heartRate: 78 },
        { timestamp: new Date(), temperature: 98.6, heartRate: 80 }
      ]);
    }
  };

  // Start/stop recording
  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setRecordingData([]);
    }
  };

  // Export health data
  const exportHealthData = () => {
    const data = {
      childInfo: { name: childName, age: childAge, gender: childGender },
      vitalSigns,
      healthHistory,
      alerts,
      recordingData,
      exportDate: new Date()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `child-health-data-${childName || 'child'}-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Handle next button click
  const handleNext = () => {
    if (currentStep === 0 && (!childName || !childAge || !childGender)) {
      alert("Please fill in all child information to continue.");
      return;
    }

    if (currentStep === 1 && selectedSymptoms.length === 0) {
      alert("Please select at least one symptom to continue.");
      return;
    }

    if (currentStep === 2) {
      setIsLoading(true);
      // Simulate API call to get child health conditions
      setTimeout(() => {
        setIsLoading(false);

        const matchedConditions = [
          {
            id: 1,
            name: "Common Cold",
            probability: 80,
            severity: "low",
            description: "A viral infection affecting the upper respiratory tract. Common in children and usually resolves within 7-10 days.",
            matchingSymptoms: [2, 3, 19],
            nonMatchingSymptoms: [7, 8],
            ageAppropriate: true,
            homeCare: ["Rest", "Fluids", "Humidifier", "Saline drops"]
          },
          {
            id: 2,
            name: "Ear Infection",
            probability: 65,
            severity: "medium",
            description: "Inflammation of the middle ear, common in young children. May require medical attention.",
            matchingSymptoms: [10, 2, 4],
            nonMatchingSymptoms: [7, 8],
            ageAppropriate: true,
            homeCare: ["Warm compress", "Pain relief", "Monitor temperature"]
          },
          {
            id: 3,
            name: "Stomach Flu (Gastroenteritis)",
            probability: 70,
            severity: "medium",
            description: "Inflammation of the stomach and intestines, usually caused by a virus. Common in children.",
            matchingSymptoms: [4, 5, 15],
            nonMatchingSymptoms: [7, 8],
            ageAppropriate: true,
            homeCare: ["Clear fluids", "BRAT diet", "Rest", "Monitor hydration"]
          }
        ];

        setResults(matchedConditions);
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
    setSelectedSymptoms([]);
    setSearchQuery("");
    setChildAge("");
    setChildGender("");
    setSymptomDuration("");
    setChildName("");
    setResults([]);
  };

  // Helper function to get symptom name by ID
  const getSymptomName = (id: number) => {
    const symptom = CHILD_SYMPTOMS.find(s => s.id === id);
    return symptom ? symptom.name : "";
  };

  // Filter symptoms based on search query, category, and urgency
  const filteredSymptoms = CHILD_SYMPTOMS.filter(symptom => 
    (symptom.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
     symptom.category.toLowerCase().includes(searchQuery.toLowerCase())) &&
    (filterCategory === "" || symptom.category === filterCategory) &&
    (filterUrgency === "" || symptom.urgency === filterUrgency)
  );

  // Get unique categories for filtering
  const symptomCategories = [...new Set(CHILD_SYMPTOMS.map(s => s.category))].sort();

  // Get urgency color
  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'low': return 'text-green-500 bg-green-100 dark:bg-green-900/30';
      case 'medium': return 'text-amber-500 bg-amber-100 dark:bg-amber-900/30';
      case 'high': return 'text-red-500 bg-red-100 dark:bg-red-900/30';
      default: return 'text-blue-500 bg-blue-100 dark:bg-blue-900/30';
    }
  };

  return (
    <motion.div 
      className="container mx-auto py-8 px-4 max-w-6xl space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Header with Child Safety Theme */}
      <div className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 dark:from-blue-900/30 dark:via-purple-900/30 dark:to-pink-900/30 backdrop-blur-sm"></div>
        <div className="relative p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-medium">
                <FaChild className="h-4 w-4 mr-2" /> Child Health Monitoring
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Child Health Monitor
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Monitor your child's health symptoms and get age-appropriate safety recommendations and care guidance
              </p>
            </div>
            
            {currentStep > 0 && (
              <Button 
                variant="outline" 
                className="gap-2"
                onClick={handleRestart}
              >
                <FaArrowLeft className="h-4 w-4" /> Start Over
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <Progress value={(currentStep / (STEPS.length - 1)) * 100} className="h-2" />
        <div className="flex justify-between mt-3">
          {STEPS.map((step, index) => (
            <motion.span 
              key={step} 
              className={`px-3 py-1 rounded-full text-xs ${
                currentStep >= index 
                ? "bg-primary/20 text-primary font-medium" 
                : "text-muted-foreground"
              }`}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              {step}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <Card className="border border-border/40 bg-card/80 backdrop-blur-sm shadow-lg overflow-hidden rounded-xl">
        {/* Step 1: Child Information */}
        {currentStep === 0 && (
          <>
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <FaChild className="h-5 w-5 text-blue-500" />
                Child Information
              </CardTitle>
              <CardDescription>
                Please provide basic information about your child to ensure age-appropriate recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">Child's Name (Optional)</label>
                  <Input
                    placeholder="Enter your child's name"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Child's Age</label>
                  <Select value={childAge} onValueChange={setChildAge}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select age range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-6months">0-6 months</SelectItem>
                      <SelectItem value="6-12months">6-12 months</SelectItem>
                      <SelectItem value="1-2years">1-2 years</SelectItem>
                      <SelectItem value="2-5years">2-5 years</SelectItem>
                      <SelectItem value="5-10years">5-10 years</SelectItem>
                      <SelectItem value="10-18years">10-18 years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Biological Sex</label>
                  <RadioGroup value={childGender} onValueChange={setChildGender} className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <label htmlFor="male">Male</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <label htmlFor="female">Female</label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/30 rounded-lg p-4 flex items-start gap-3">
                  <FaInfoCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-700 dark:text-blue-400">Privacy & Safety</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      All information is processed locally and securely. We use this data only to provide age-appropriate health recommendations for your child.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </>
        )}

        {/* Step 2: Select Symptoms */}
        {currentStep === 1 && (
          <>
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <FaNotesMedical className="h-5 w-5 text-blue-500" />
                Select Symptoms
              </CardTitle>
              <CardDescription>
                Select all symptoms your child is experiencing. This helps us provide accurate age-appropriate recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-grow">
                  <Input
                    className="pl-10"
                    placeholder="Search symptoms..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                </div>
                
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="md:w-[200px]">
                    <div className="flex items-center gap-2">
                      <FaFilter className="h-4 w-4 text-muted-foreground" />
                      <span>{filterCategory || "All Categories"}</span>
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Categories</SelectItem>
                    {symptomCategories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={filterUrgency} onValueChange={setFilterUrgency}>
                  <SelectTrigger className="md:w-[200px]">
                    <div className="flex items-center gap-2">
                      <FaExclamationTriangle className="h-4 w-4 text-muted-foreground" />
                      <span>{filterUrgency || "All Urgency"}</span>
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Urgency</SelectItem>
                    <SelectItem value="low">Low Urgency</SelectItem>
                    <SelectItem value="medium">Medium Urgency</SelectItem>
                    <SelectItem value="high">High Urgency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {selectedSymptoms.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium mb-3">Selected Symptoms ({selectedSymptoms.length})</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedSymptoms.map(id => (
                      <Badge key={id} variant="secondary" className="pl-2 pr-1 py-1 flex items-center gap-1">
                        {getSymptomName(id)}
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-5 w-5 p-0 rounded-full hover:bg-muted"
                          onClick={() => toggleSymptom(id)}
                        >
                          <FaTimes className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ))}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="gap-1"
                      onClick={() => setSelectedSymptoms([])}
                    >
                      <FaTimes className="h-3 w-3" /> Clear All
                    </Button>
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {filteredSymptoms.length === 0 ? (
                  <div className="col-span-full text-center py-8">
                    <FaInfoCircle className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">No symptoms match your search criteria</p>
                  </div>
                ) : (
                  <motion.div 
                    className="col-span-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2"
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                  >
                    {filteredSymptoms.map(symptom => (
                      <motion.div key={symptom.id} variants={itemVariants}>
                        <div 
                          className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${
                            selectedSymptoms.includes(symptom.id) 
                              ? 'bg-primary/10 border-primary/30 border'
                              : 'hover:bg-muted/50 border border-border'
                          }`}
                          onClick={() => toggleSymptom(symptom.id)}
                        >
                          <div className={`h-5 w-5 rounded flex items-center justify-center mr-3 ${
                            selectedSymptoms.includes(symptom.id)
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          }`}>
                            {selectedSymptoms.includes(symptom.id) && <FaCheck className="h-3 w-3" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="font-medium">{symptom.name}</p>
                              <Badge className={`text-xs ${getUrgencyColor(symptom.urgency)}`}>
                                {symptom.urgency}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{symptom.category} • {symptom.ageGroup}</p>
                          </div>
                          {selectedSymptoms.includes(symptom.id) && (
                            <Badge className="bg-primary ml-2">Selected</Badge>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </div>
              
              <div className="mt-6 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/30 rounded-lg p-4 flex items-start gap-3">
                <FaInfoCircle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-amber-700 dark:text-amber-400">Child Health Tips</h4>
                  <ul className="mt-2 text-sm text-muted-foreground space-y-1">
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-500"></div>
                      Select all symptoms your child is experiencing, even mild ones
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-500"></div>
                      Pay attention to high-urgency symptoms (marked in red)
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-500"></div>
                      Consider your child's age when selecting symptoms
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </>
        )}

        {/* Step 3: Health Assessment */}
        {currentStep === 2 && (
          <>
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <FaHeartbeat className="h-5 w-5 text-blue-500" />
                Health Assessment
              </CardTitle>
              <CardDescription>
                Provide additional details about your child's symptoms to help us give better recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">How long has your child been experiencing these symptoms?</label>
                  <Select value={symptomDuration} onValueChange={setSymptomDuration}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hours">Less than 24 hours</SelectItem>
                      <SelectItem value="days">1-3 days</SelectItem>
                      <SelectItem value="week">4-7 days</SelectItem>
                      <SelectItem value="twoWeeks">1-2 weeks</SelectItem>
                      <SelectItem value="month">More than 2 weeks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Selected Symptoms</label>
                  <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                    {selectedSymptoms.map(id => (
                      <div key={id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FaCheckCircle className="text-primary h-4 w-4" />
                          <span>{getSymptomName(id)}</span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-7 w-7 p-0 rounded-full hover:bg-muted"
                          onClick={() => toggleSymptom(id)}
                        >
                          <FaTimes className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/30 rounded-lg p-4 flex items-start gap-3">
                  <FaExclamationTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-red-700 dark:text-red-400">Important Note</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      This tool is for informational purposes only and is not a substitute for professional medical advice. 
                      Always consult with your child's pediatrician for medical concerns, especially for children under 2 years old.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </>
        )}

        {/* Step 4: Safety Recommendations */}
        {currentStep === 3 && (
          <>
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <FaRegLightbulb className="h-5 w-5 text-blue-500" />
                Safety Recommendations
              </CardTitle>
              <CardDescription>
                Based on your child's symptoms and age, here are our recommendations.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {isLoading ? (
                <div className="py-12 text-center">
                  <div className="w-full bg-muted rounded-full h-2 mb-6">
                    <div className="bg-primary h-2 rounded-full transition-all duration-300" style={{ width: `${analysisProgress}%` }}></div>
                  </div>
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="font-medium text-lg">Analyzing your child's symptoms...</p>
                  <p className="text-muted-foreground mt-3">Using child health guidelines to provide age-appropriate recommendations</p>
                </div>
              ) : (
                <>
                  {results.length === 0 ? (
                    <div className="p-12 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                        <FaInfoCircle className="text-primary text-2xl" />
                      </div>
                      <h3 className="text-lg font-medium mb-2">No Conditions Matched</h3>
                      <p className="text-muted-foreground max-w-md mx-auto">No conditions matched your child's symptoms. Please try adding more symptoms or consult with your pediatrician.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <h3 className="text-xl font-semibold">Possible Conditions</h3>
                      {results.map((condition) => (
                        <Card key={condition.id} className="border-l-4 border-l-blue-500">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h4 className="text-lg font-semibold">{condition.name}</h4>
                                <Badge className={`mt-2 ${getUrgencyColor(condition.severity)}`}>
                                  {condition.severity} severity
                                </Badge>
                              </div>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-primary">{condition.probability}%</div>
                                <div className="text-sm text-muted-foreground">Match</div>
                              </div>
                            </div>
                            
                            <p className="text-muted-foreground mb-4">{condition.description}</p>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <h5 className="font-medium mb-2">Matching Symptoms:</h5>
                                <div className="flex flex-wrap gap-1">
                                  {condition.matchingSymptoms.map(id => (
                                    <Badge key={id} variant="secondary" className="text-xs">
                                      <FaCheck className="h-3 w-3 mr-1" /> {getSymptomName(id)}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              
                              <div>
                                <h5 className="font-medium mb-2">Home Care Tips:</h5>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                  {condition.homeCare.map((tip, index) => (
                                    <li key={index} className="flex items-center gap-2">
                                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                                      {tip}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </>
        )}

        {/* Step 5: Real-time Monitoring Dashboard */}
        {currentStep === 4 && (
          <>
            <CardHeader className="border-b">
              <CardTitle className="flex items-center gap-2">
                <FaHeartbeat className="h-5 w-5 text-blue-500" />
                Real-time Health Monitoring
              </CardTitle>
              <CardDescription>
                Monitor your child's vital signs in real-time with live data tracking and alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {/* Monitoring Controls */}
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={toggleMonitoring}
                      className={`gap-2 ${isMonitoring ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
                    >
                      {isMonitoring ? <FaStop className="h-4 w-4" /> : <FaPlay className="h-4 w-4" />}
                      {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
                    </Button>
                    
                    <Button
                      onClick={toggleRecording}
                      variant="outline"
                      className={`gap-2 ${isRecording ? 'bg-red-50 border-red-200' : ''}`}
                      disabled={!isMonitoring}
                    >
                      {isRecording ? <FaStop className="h-4 w-4" /> : <FaPlay className="h-4 w-4" />}
                      {isRecording ? 'Stop Recording' : 'Start Recording'}
                    </Button>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button onClick={exportHealthData} variant="outline" size="sm" className="gap-2">
                      <FaDownload className="h-4 w-4" />
                      Export Data
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <FaShare className="h-4 w-4" />
                      Share
                    </Button>
                  </div>
                </div>

                {/* Current Time */}
                <div className="text-center text-sm text-muted-foreground">
                  <FaClock className="h-4 w-4 inline mr-2" />
                  {currentTime.toLocaleString()}
                </div>

                {/* Vital Signs Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-red-100">
                        <FaThermometerHalf className="h-5 w-5 text-red-500" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Temperature</p>
                        <p className="text-2xl font-bold">{vitalSigns.temperature}°F</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-green-100">
                        <FaHeartbeat className="h-5 w-5 text-green-500" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Heart Rate</p>
                        <p className="text-2xl font-bold">{vitalSigns.heartRate} BPM</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-blue-100">
                        <FaTint className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Oxygen</p>
                        <p className="text-2xl font-bold">{vitalSigns.oxygenSaturation}%</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-purple-100">
                        <FaChartLine className="h-5 w-5 text-purple-500" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Blood Pressure</p>
                        <p className="text-lg font-bold">{vitalSigns.bloodPressure.systolic}/{vitalSigns.bloodPressure.diastolic}</p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Health History Chart */}
                {healthHistory.length > 0 && (
                  <Card className="p-4">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FaArrowUp className="h-5 w-5" />
                        Health History
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 bg-muted/20 rounded-lg p-4 flex items-end justify-between">
                        {healthHistory.map((entry, index) => (
                          <div key={index} className="flex flex-col items-center gap-2">
                            <div 
                              className="w-8 bg-blue-500 rounded-t"
                              style={{ height: `${(entry.temperature - 95) * 20}px` }}
                            />
                            <div className="text-xs text-muted-foreground">
                              {entry.timestamp.toLocaleTimeString().slice(0, 5)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Active Alerts */}
                {alerts.length > 0 && (
                  <Card className="p-4">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FaBell className="h-5 w-5 text-red-500" />
                        Active Alerts ({alerts.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {alerts.slice(-5).map((alert) => (
                          <div key={alert.id} className={`p-3 rounded-lg border-l-4 ${
                            alert.severity === 'high' ? 'border-red-500 bg-red-50' :
                            alert.severity === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                            'border-blue-500 bg-blue-50'
                          }`}>
                            <div className="flex items-center justify-between">
                              <p className="font-medium">{alert.message}</p>
                              <span className="text-xs text-muted-foreground">
                                {alert.timestamp.toLocaleTimeString()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Recording Status */}
                {isRecording && (
                  <Card className="p-4 border-green-200 bg-green-50">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="font-medium text-green-700">Recording in progress...</span>
                      <span className="text-sm text-green-600">({recordingData.length} data points)</span>
                    </div>
                  </Card>
                )}
              </div>
            </CardContent>
          </>
        )}
        
        <CardFooter className="bg-muted/20 border-t p-4 flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="gap-2"
          >
            <FaArrowLeft className="h-4 w-4" /> Previous
          </Button>
          <Button
            onClick={handleNext}
            disabled={isLoading || (currentStep === 0 && (!childName || !childAge || !childGender)) || (currentStep === 1 && selectedSymptoms.length === 0)}
            className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
          >
            {isLoading ? (
              <>
                <FaSyncAlt className="animate-spin h-4 w-4" /> Analyzing...
              </>
            ) : (
              <>
                {currentStep === STEPS.length - 1 ? "Complete" : "Next"} <FaArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
      
      {/* Emergency Contact */}
      <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/30 rounded-lg p-4 flex items-start gap-3 mt-6">
        <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center flex-shrink-0">
          <FaPhone className="h-5 w-5 text-red-600 dark:text-red-400" />
        </div>
        <div>
          <h4 className="font-medium text-red-700 dark:text-red-400">Emergency Warning Signs for Children</h4>
          <p className="mt-1 text-sm text-muted-foreground">
            Seek immediate medical attention if your child has: difficulty breathing, severe dehydration, 
            high fever (over 104°F), severe headache with neck stiffness, or any signs of serious illness.
            Call emergency services (911) or go to your nearest emergency room immediately.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ChildHealthMonitor;
