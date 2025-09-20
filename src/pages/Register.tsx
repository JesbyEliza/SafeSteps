import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, ArrowRight, CheckCircle, Eye, MapPin, AlertTriangle, Phone, Users, Star, Check, Lock, Zap } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { z } from "zod";
import { useAuth } from "@/contexts/AuthContext";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { register: registerUser, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    try {
      registerSchema.parse(formData);
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    const success = await registerUser(formData.name, formData.email, formData.password);
    
    if (success) {
      toast({
        title: "Registration successful",
        description: "Welcome to Safe Steps! Your account has been created.",
      });
      
      navigate("/dashboard");
    } else {
      toast({
        variant: "destructive",
        title: "Registration failed",
        description: "An error occurred during registration. Please try again.",
      });
    }
    
    setIsLoading(false);
  };

  // Password strength indicators
  const getPasswordStrength = (password: string) => {
    if (!password) return { strength: 0, text: "" };
    
    const hasLowerCase = /[a-z]/.test(password);
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    const checks = [hasLowerCase, hasUpperCase, hasNumbers, hasSpecialChars];
    const passedChecks = checks.filter(Boolean).length;
    
    if (password.length < 6) return { strength: 1, text: "Weak" };
    if (passedChecks <= 2) return { strength: 2, text: "Medium" };
    if (passedChecks === 3) return { strength: 3, text: "Strong" };
    return { strength: 4, text: "Very strong" };
  };
  
  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        {[...Array(20)].map((_, i) => {
          const size = Math.random() * 100 + 50;
          const duration = Math.random() * 20 + 15;
          const delay = Math.random() * 5;
          const opacity = 0.15 + Math.random() * 0.15;
          
          return (
          <div 
            key={i}
              className={`absolute rounded-full bg-gradient-to-r ${
                i % 3 === 0 
                  ? 'from-blue-500/10 to-green-500/10' 
                  : i % 3 === 1 
                  ? 'from-green-500/10 to-blue-500/10' 
                  : 'from-blue-500/10 to-green-500/10'
              }`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                opacity: opacity,
                animation: `float ${duration}s ease-in-out ${delay}s infinite`
            }}
          ></div>
          );
        })}
      </div>
      
      <div className="flex min-h-screen">
        {/* Left Column - Content */}
        <div className="hidden lg:flex lg:w-1/2 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-blue-500/20"></div>
          <div className="relative z-10 flex flex-col justify-center px-12 py-16">
            <div className="max-w-md">
              <div className="flex items-center gap-3 mb-8">
            <div className="relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full blur opacity-60 animate-pulse-subtle"></div>
                  <Shield className="h-10 w-10 text-blue-500 relative" />
                </div>
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">Safe Steps</span>
              </div>

              <h1 className="text-4xl font-bold mb-6 leading-tight">
                Start protecting your <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">family today</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Join thousands of parents who trust Safe Steps to keep their children safe with advanced AI monitoring and real-time alerts.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-green-500/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">AI-Powered Protection</h3>
                    <p className="text-muted-foreground">Advanced artificial intelligence monitors your child's safety 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500/10 to-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Location Tracking</h3>
                    <p className="text-muted-foreground">Know exactly where your child is with precise GPS tracking</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-green-500/10 flex items-center justify-center flex-shrink-0">
                    <Lock className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Privacy First</h3>
                    <p className="text-muted-foreground">Your family's data is encrypted and secure with enterprise-grade protection</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Users className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <div className="font-semibold">Join 50,000+ families</div>
                    <div className="text-sm text-muted-foreground">Parents worldwide trust Safe Steps</div>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">4.9/5 rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column - Register Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-md">
            <div className="flex justify-center mb-8 lg:hidden">
              <Link to="/" className="flex items-center gap-2 text-xl font-bold">
                <div className="relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full blur opacity-60 animate-pulse-subtle"></div>
                  <Shield className="h-8 w-8 text-blue-500 relative" />
                </div>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">Safe Steps</span>
              </Link>
            </div>
            
            <Card className="border-border/50 overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-green-500/5 opacity-30"></div>
          <CardHeader className="space-y-1 relative">
                <CardTitle className="text-2xl font-bold">Create your account</CardTitle>
            <CardDescription>
                  Enter your details to start protecting your family
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Alex Johnson"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? "border-red-500" : ""}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500">{errors.name}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email" 
                    placeholder="hello@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500">{errors.email}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? "border-red-500" : ""}
                  />
                  {errors.password && (
                    <p className="text-sm text-red-500">{errors.password}</p>
                  )}
                  
                  {formData.password && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {[...Array(4)].map((_, i) => (
                          <div 
                            key={i} 
                            className={`h-1 flex-1 rounded-full ${
                              i < passwordStrength.strength 
                                ? passwordStrength.strength <= 1 
                                  ? "bg-red-500" 
                                  : passwordStrength.strength === 2 
                                    ? "bg-yellow-500" 
                                    : "bg-green-500"
                                : "bg-muted"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {passwordStrength.text}
                      </p>
                    </div>
                  )}
                  
                  <div className="space-y-1 mt-2">
                    <div className="text-sm text-muted-foreground">Password should contain:</div>
                    <ul className="space-y-1">
                      {[
                        { check: formData.password.length >= 6, text: "At least 6 characters" },
                        { check: /[A-Z]/.test(formData.password), text: "One uppercase letter" },
                        { check: /[0-9]/.test(formData.password), text: "One number" },
                        { check: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password), text: "One special character" }
                      ].map((item, i) => (
                        <li key={i} className="text-xs flex items-center gap-1.5">
                          <div className={`h-3.5 w-3.5 rounded-full flex items-center justify-center ${
                            item.check ? "bg-green-500/20 text-green-700 dark:text-green-500" : "bg-muted"
                          }`}>
                            {item.check && <Check className="h-2.5 w-2.5" />}
                          </div>
                          <span className={item.check ? "text-foreground" : "text-muted-foreground"}>
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={errors.confirmPassword ? "border-red-500" : ""}
                  />
                  {errors.confirmPassword && (
                    <p className="text-sm text-red-500">{errors.confirmPassword}</p>
                  )}
                </div>
                
                <Button 
                  type="submit" 
                      className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-green-500 hover:opacity-90 transition-all duration-300 group"
                  disabled={isLoading || authLoading}
                >
                      <span className="relative z-10">{isLoading || authLoading ? "Creating account..." : "Create account"}</span>
                      <ArrowRight className="h-4 w-4 ml-2 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4 relative">
            <div className="relative flex items-center w-full">
              <div className="flex-grow border-t border-border"></div>
              <div className="px-3 text-sm text-muted-foreground">OR</div>
              <div className="flex-grow border-t border-border"></div>
            </div>
            
                <Button variant="outline" className="w-full group hover:border-blue-500/50 transition-all duration-300">
                  <span className="group-hover:text-blue-500 transition-colors duration-300">Continue with Google</span>
            </Button>
            
            <div className="text-center text-sm">
              Already have an account?{" "}
                  <Link to="/login" className="text-blue-500 hover:underline font-medium transition-colors duration-300">
                Sign in
              </Link>
            </div>
          </CardFooter>
        </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register; 