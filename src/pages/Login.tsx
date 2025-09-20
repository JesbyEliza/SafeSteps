import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, ArrowRight, CheckCircle, Eye, MapPin, AlertTriangle, Phone, Users, Star } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { z } from "zod";
import { useAuth } from "@/contexts/AuthContext";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      loginSchema.parse(formData);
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
    
    const success = await login(formData.email, formData.password);
    
    if (success) {
      toast({
        title: "Login successful",
        description: "Welcome back to Safe Steps!",
      });
      
      navigate("/dashboard");
    } else {
      setErrors({
        auth: "Invalid email or password. Please try again.",
      });
      
      toast({
        variant: "destructive",
        title: "Login failed",
        description: "Invalid email or password. Please try again.",
      });
    }
    
    setIsLoading(false);
  };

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
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-green-500/20"></div>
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
                Welcome back to <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-green-500">Safe Steps</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Continue protecting your children with our advanced AI-powered safety monitoring system.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-green-500/10 flex items-center justify-center flex-shrink-0">
                    <Eye className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Real-time Monitoring</h3>
                    <p className="text-muted-foreground">Track your child's location and activities with live updates</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-500/10 to-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Instant Alerts</h3>
                    <p className="text-muted-foreground">Get notified immediately when your child needs help</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-green-500/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Secure & Private</h3>
                    <p className="text-muted-foreground">Your family's data is protected with enterprise-grade security</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <div className="font-semibold">Trusted by 50,000+ families</div>
                    <div className="text-sm text-muted-foreground">Join parents worldwide who trust Safe Steps</div>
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
        
        {/* Right Column - Login Form */}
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
            <CardTitle className="text-2xl font-bold">Sign in to your account</CardTitle>
            <CardDescription>
                  Enter your email and password to access your safety dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="relative">
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                        <Link to="/forgot-password" className="text-sm text-blue-500 hover:underline">
                      Forgot password?
                    </Link>
                  </div>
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
                </div>
                
                {errors.auth && (
                  <div className="bg-red-50 dark:bg-red-900/20 text-red-500 p-3 rounded-md text-sm">
                    {errors.auth}
                  </div>
                )}
                
                <Button 
                  type="submit" 
                      className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-green-500 hover:opacity-90 transition-all duration-300 group"
                  disabled={isLoading || authLoading}
                >
                      <span className="relative z-10">{isLoading || authLoading ? "Signing in..." : "Sign in"}</span>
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
              Don't have an account?{" "}
                  <Link to="/register" className="text-blue-500 hover:underline font-medium transition-colors duration-300">
                Sign up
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

export default Login; 