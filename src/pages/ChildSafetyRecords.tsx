import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaFileAlt, FaFileUpload, FaFileDownload, FaShareAlt, FaSearch, 
  FaEllipsisV, FaFilePdf, FaFileImage, FaFileCsv, FaLock, FaEye, 
  FaCalendarAlt, FaHospital, FaUser, FaStethoscope, FaDownload,
  FaFilter, FaSort, FaCheckCircle, FaTimes, FaPlus, FaCloudUploadAlt,
  FaShieldAlt, FaInfoCircle, FaExternalLinkAlt, FaSyncAlt, FaChild,
  FaHeart, FaBrain, FaSchool, FaHome, FaCar, FaSwimmingPool
} from 'react-icons/fa';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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

// Mock data generator for child safety records
const generateChildSafetyRecords = () => {
  const recordTypes = ['Health Checkup', 'Vaccination Record', 'Safety Incident', 'Emergency Contact', 'Allergy Alert', 'Growth Chart', 'Safety Training', 'Location Alert'];
  const providers = ['Children\'s Hospital', 'Pediatric Care Center', 'Family Safety Clinic', 'Child Wellness Center', 'Emergency Response Team'];
  const doctors = ['Dr. Sarah Johnson', 'Dr. Michael Chen', 'Dr. Emily Rodriguez', 'Dr. David Kim', 'Dr. Lisa Thompson', 'Dr. James Wilson'];
  const fileTypes = ['pdf', 'csv', 'jpg', 'doc'];
  const safetyCategories = ['Health', 'Location', 'Emergency', 'Education', 'Physical', 'Digital'];
  
  return Array(20).fill(0).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - Math.floor(Math.random() * 365)); // Random date within last year
    
    const fileType = fileTypes[Math.floor(Math.random() * fileTypes.length)];
    const recordType = recordTypes[Math.floor(Math.random() * recordTypes.length)];
    const provider = providers[Math.floor(Math.random() * providers.length)];
    const doctor = doctors[Math.floor(Math.random() * doctors.length)];
    const category = safetyCategories[Math.floor(Math.random() * safetyCategories.length)];
    
    return {
      id: `child-safety-${i + 1}`,
      title: `${recordType} - ${date.toLocaleDateString()}`,
      date: date,
      provider: provider,
      doctor: doctor,
      type: recordType,
      category: category,
      fileType: fileType,
      fileSize: Math.floor(Math.random() * 10000) + 200,
      shared: Math.random() > 0.7,
      flagged: Math.random() > 0.8,
      priority: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
      notes: Math.random() > 0.6 ? "Important child safety information included" : null,
      childName: `Child ${String.fromCharCode(65 + Math.floor(Math.random() * 3))}` // Child A, B, or C
    };
  }).sort((a, b) => b.date.getTime() - a.date.getTime()); // Sort by date (newest first)
};

const ChildSafetyRecords = () => {
  const [records, setRecords] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [isUploading, setIsUploading] = useState(false);
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [viewingRecord, setViewingRecord] = useState<any>(null);
  const [categoryFilter, setCategoryFilter] = useState("all");
  
  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setRecords(generateChildSafetyRecords());
    }, 800);
  }, []);
  
  const filteredRecords = records
    .filter(record => 
      (filter === "all" || record.type === filter) &&
      (categoryFilter === "all" || record.category === categoryFilter) &&
      (searchQuery === "" || 
        record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        record.childName.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === "date") {
        comparison = a.date.getTime() - b.date.getTime();
      } else if (sortBy === "title") {
        comparison = a.title.localeCompare(b.title);
      } else if (sortBy === "provider") {
        comparison = a.provider.localeCompare(b.provider);
      } else if (sortBy === "type") {
        comparison = a.type.localeCompare(b.type);
      } else if (sortBy === "priority") {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      
      return sortOrder === "asc" ? comparison : -comparison;
    });
  
  const handleUpload = () => {
    setIsUploading(true);
    
    // Simulate upload delay
    setTimeout(() => {
      const newRecord = {
        id: `child-safety-${records.length + 1}`,
        title: `New Safety Record - ${new Date().toLocaleDateString()}`,
        date: new Date(),
        provider: "Parent Upload",
        doctor: "N/A",
        type: "Safety Incident",
        category: "Emergency",
        fileType: "pdf",
        fileSize: 1458,
        shared: false,
        flagged: false,
        priority: 'medium',
        notes: null,
        childName: "Child A"
      };
      
      setRecords([newRecord, ...records]);
      setIsUploading(false);
    }, 2000);
  };
  
  const toggleRecordSelection = (id: string) => {
    if (selectedRecords.includes(id)) {
      setSelectedRecords(selectedRecords.filter(recordId => recordId !== id));
    } else {
      setSelectedRecords([...selectedRecords, id]);
    }
  };
  
  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("desc");
    }
  };
  
  const SortIcon = ({ column }: { column: string }) => {
    if (sortBy !== column) return null;
    
    return (
      <span className="ml-1 text-foreground/50">
        {sortOrder === "asc" ? "↑" : "↓"}
      </span>
    );
  };
  
  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'pdf':
        return <FaFilePdf className="text-red-500" />;
      case 'jpg':
        return <FaFileImage className="text-blue-500" />;
      case 'csv':
        return <FaFileCsv className="text-green-500" />;
      default:
        return <FaFileAlt className="text-muted-foreground" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Health':
        return <FaHeart className="text-red-500" />;
      case 'Location':
        return <FaHome className="text-blue-500" />;
      case 'Emergency':
        return <FaShieldAlt className="text-orange-500" />;
      case 'Education':
        return <FaSchool className="text-green-500" />;
      case 'Physical':
        return <FaSwimmingPool className="text-purple-500" />;
      case 'Digital':
        return <FaBrain className="text-indigo-500" />;
      default:
        return <FaChild className="text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  
  const recordTypeFilters = ["all", ...Array.from(new Set(records.map(r => r.type)))];
  const categoryFilters = ["all", ...Array.from(new Set(records.map(r => r.category)))];
  
  return (
    <motion.div 
      className="container mx-auto py-8 px-4 max-w-7xl space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header with Gradient Background */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20 dark:from-red-950/30 dark:to-orange-950/30 backdrop-blur-sm"></div>
        <div className="relative p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-sm font-medium">
                <FaShieldAlt className="h-4 w-4 mr-2" /> Child Safety Compliant
              </div>
              <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                <FaChild className="h-8 w-8 text-red-500" />
                Child Safety Records
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Securely access, manage, and share your child's safety records, health history, and safety incidents in one place.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handleUpload}
                disabled={isUploading}
                className="gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white"
              >
                {isUploading ? <FaSyncAlt className="animate-spin" /> : <FaCloudUploadAlt />}
                <span>{isUploading ? 'Uploading...' : 'Upload Record'}</span>
              </Button>
              
              <Button variant="outline" className="gap-2">
                <FaPlus className="h-4 w-4" />
                <span>Add Safety Entry</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Advanced search and filter section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <div className="lg:col-span-2">
          <div className="relative flex">
            <Input
              type="text"
              placeholder="Search safety records by title, provider, doctor, child..."
              className="pl-10 pr-4 py-2 rounded-l-lg border-r-0 focus:ring-2 focus:ring-red-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button 
              className="rounded-l-none bg-red-600 text-white hover:bg-red-700"
            >
              <FaSearch className="h-4 w-4" />
            </Button>
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none">
              <FaSearch className="h-4 w-4" />
            </div>
          </div>
        </div>
        
        <Select
          value={filter}
          onValueChange={setFilter}
        >
          <SelectTrigger className="w-full">
            <div className="flex items-center gap-2">
              <FaFilter className="h-4 w-4 text-muted-foreground" />
              <span>{filter === "all" ? "All Record Types" : filter}</span>
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Record Types</SelectItem>
            {recordTypeFilters.filter(t => t !== "all").map((type) => (
              <SelectItem key={type} value={type}>{type}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={categoryFilter}
          onValueChange={setCategoryFilter}
        >
          <SelectTrigger className="w-full">
            <div className="flex items-center gap-2">
              <FaChild className="h-4 w-4 text-muted-foreground" />
              <span>{categoryFilter === "all" ? "All Categories" : categoryFilter}</span>
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categoryFilters.filter(c => c !== "all").map((category) => (
              <SelectItem key={category} value={category}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select
          value={sortBy}
          onValueChange={(value) => {
            setSortBy(value);
            setSortOrder(sortOrder === "asc" ? "desc" : "asc");
          }}
        >
          <SelectTrigger className="w-full">
            <div className="flex items-center gap-2">
              <FaSort className="h-4 w-4 text-muted-foreground" />
              <span>Sort by: {sortBy.charAt(0).toUpperCase() + sortBy.slice(1)} {sortOrder === "asc" ? "↑" : "↓"}</span>
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Date</SelectItem>
            <SelectItem value="title">Title</SelectItem>
            <SelectItem value="provider">Provider</SelectItem>
            <SelectItem value="type">Type</SelectItem>
            <SelectItem value="priority">Priority</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Action buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Button 
          variant="outline" 
          size="sm" 
          className={`${selectedRecords.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={selectedRecords.length === 0}
          onClick={() => setIsShareModalOpen(true)}
        >
          <FaShareAlt className="mr-2 h-4 w-4" />
          Share Selected
        </Button>
        
        <Button 
          variant="outline" 
          size="sm"
          className={`${selectedRecords.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={selectedRecords.length === 0}
        >
          <FaDownload className="mr-2 h-4 w-4" />
          Download Selected
        </Button>
        
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              <FaFilter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="start">
            <div className="space-y-4">
              <h4 className="font-medium">Filter Safety Records</h4>
              <div className="space-y-2">
                <h5 className="text-sm font-medium">Date Range</h5>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">Last 30 days</Button>
                  <Button variant="outline" size="sm" className="flex-1">Last 90 days</Button>
                  <Button variant="outline" size="sm" className="flex-1">Last year</Button>
                </div>
              </div>
              <div className="space-y-2">
                <h5 className="text-sm font-medium">Priority Level</h5>
                <div className="space-y-1">
                  {['High', 'Medium', 'Low'].map(priority => (
                    <div key={priority} className="flex items-center">
                      <input type="checkbox" id={priority} className="mr-2 accent-red-500" />
                      <label htmlFor={priority} className="text-sm">{priority}</label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <h5 className="text-sm font-medium">Provider</h5>
                <div className="space-y-1">
                  {['Children\'s Hospital', 'Pediatric Care Center', 'Family Safety Clinic'].map(provider => (
                    <div key={provider} className="flex items-center">
                      <input type="checkbox" id={provider} className="mr-2 accent-red-500" />
                      <label htmlFor={provider} className="text-sm">{provider}</label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <Button variant="ghost" size="sm">Reset</Button>
                <Button size="sm">Apply Filters</Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>
        
        <div className="ml-auto">
          <Tabs defaultValue="list" className="w-[160px]">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="list">List</TabsTrigger>
              <TabsTrigger value="grid">Grid</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Records List */}
      <motion.div 
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {filteredRecords.map((record, index) => (
          <motion.div key={record.id} variants={itemVariants}>
            <Card className="hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-red-50 dark:bg-red-950/20 flex items-center justify-center">
                        {getFileIcon(record.fileType)}
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                          {record.title}
                        </h3>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getPriorityColor(record.priority)}`}
                        >
                          {record.priority.toUpperCase()}
                        </Badge>
                        {record.flagged && (
                          <Badge variant="outline" className="bg-orange-100 text-orange-800 border-orange-200">
                            <FaShieldAlt className="h-3 w-3 mr-1" />
                            Flagged
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                        <div className="flex items-center gap-1">
                          <FaCalendarAlt className="h-4 w-4" />
                          <span>{record.date.toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaHospital className="h-4 w-4" />
                          <span>{record.provider}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaUser className="h-4 w-4" />
                          <span>{record.doctor}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <FaChild className="h-4 w-4" />
                          <span>{record.childName}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          {getCategoryIcon(record.category)}
                          <span className="text-sm font-medium">{record.category}</span>
                        </div>
                        <span className="text-gray-400">•</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {record.fileSize} KB • {record.fileType.toUpperCase()}
                        </span>
                        {record.shared && (
                          <>
                            <span className="text-gray-400">•</span>
                            <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">
                              <FaShareAlt className="h-3 w-3 mr-1" />
                              Shared
                            </Badge>
                          </>
                        )}
                      </div>
                      
                      {record.notes && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                          {record.notes}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <input
                      type="checkbox"
                      checked={selectedRecords.includes(record.id)}
                      onChange={() => toggleRecordSelection(record.id)}
                      className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                    />
                    
                    <div className="flex items-center space-x-1">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <FaEye className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>View Record</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <FaDownload className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Download Record</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <FaShareAlt className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Share Record</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <FaEllipsisV className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>More Options</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {filteredRecords.length === 0 && (
        <motion.div 
          className="text-center py-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <FaFileAlt className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No safety records found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {searchQuery || filter !== "all" || categoryFilter !== "all" 
              ? "Try adjusting your search or filter criteria."
              : "Upload your first child safety record to get started."
            }
          </p>
          <Button onClick={handleUpload} className="gap-2">
            <FaCloudUploadAlt />
            Upload First Record
          </Button>
        </motion.div>
      )}

      {/* Share Modal */}
      <Dialog open={isShareModalOpen} onOpenChange={setIsShareModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Safety Records</DialogTitle>
            <DialogDescription>
              Select how you want to share the selected {selectedRecords.length} safety record(s).
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Share with:</label>
              <Input placeholder="Enter email addresses..." />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message (optional):</label>
              <Input placeholder="Add a message..." />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Access Level:</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select access level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="view">View Only</SelectItem>
                  <SelectItem value="download">View & Download</SelectItem>
                  <SelectItem value="edit">Full Access</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsShareModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsShareModalOpen(false)}>
              Share Records
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default ChildSafetyRecords;
