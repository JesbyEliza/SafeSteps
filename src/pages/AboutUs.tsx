import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Users, Mail, Linkedin, Twitter } from "lucide-react";
import { User } from "lucide-react";

// Team member focused on child safety
const teamMembers = [
  {
    name: "Jesby Eliza",
    role: "Founder & Child Safety Expert",
    bio: "Passionate about child safety and protection. Specializes in developing comprehensive monitoring systems and safety protocols that give parents peace of mind while ensuring children's wellbeing and security."
  }
];

const features = [
  {
    title: "Real-time Monitoring",
    description:
      "Advanced location tracking, activity monitoring, and instant alerts to keep your child safe 24/7.",
    icon: "🛡️",
  },
  {
    title: "AI-Powered Safety",
    description:
      "Smart algorithms analyze patterns and behaviors to predict potential risks and provide proactive protection.",
    icon: "🤖",
  },
  {
    title: "Privacy First",
    description:
      "Your child's data is encrypted and secure. We prioritize privacy while maintaining comprehensive safety monitoring.",
    icon: "🔒",
  },
  {
    title: "Parental Control",
    description:
      "Complete control over monitoring settings, screen time limits, and safety zones with easy-to-use interfaces.",
    icon: "👨‍👩‍👧‍👦",
  },
];

export default function AboutUs() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="py-12 text-center"
      >
        <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 border-none">About Us</Badge>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent">
          Safe Steps - Child Safety First
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          We're on a mission to protect children through innovative technology and comprehensive safety monitoring solutions that give parents peace of mind.
        </p>
      </motion.section>

      <Separator className="my-8" />

      {/* Mission Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        <div className="space-y-6">
          <Badge variant="outline" className="mb-2">Our Mission</Badge>
          <h2 className="text-3xl font-bold">Protecting children through advanced technology</h2>
          <p className="text-muted-foreground">
            At Safe Steps, we believe that every child deserves to be safe and protected. 
            Our platform combines cutting-edge monitoring technology with comprehensive safety protocols to provide parents with 
            real-time insights and peace of mind about their child's wellbeing.
          </p>
          <p className="text-muted-foreground">
            We're committed to empowering parents with the tools, knowledge, and support needed to 
            ensure their children's safety while respecting privacy and promoting healthy development.
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-500/10 to-green-500/10 p-8 rounded-2xl border border-blue-500/20 backdrop-blur-sm h-[400px] flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="text-6xl">🛡️</div>
            <h3 className="text-2xl font-semibold">Protecting Children</h3>
            <p className="text-muted-foreground max-w-md">
              Like a protective shield, we believe in safeguarding children through advanced technology, 
              constant monitoring, and proactive safety measures.
            </p>
          </div>
        </div>
      </motion.section>

      <Separator className="my-8" />

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="py-12"
      >
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-2">What Sets Us Apart</Badge>
          <h2 className="text-3xl font-bold">Our Core Values</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
            >
              <Card className="h-full border-primary/10 bg-background/50 backdrop-blur-sm hover:bg-background/80 transition-all">
                <CardHeader>
                  <div className="text-3xl mb-2">{feature.icon}</div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <Separator className="my-8" />

      {/* Team Section */}
      <div className="py-24 sm:py-32">
        <div className="container px-6 mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-3 py-1 rounded-full bg-health-accent/10 text-health-accent text-sm font-medium mb-4 backdrop-blur-sm border border-health-accent/20"
            >
              <Users className="h-4 w-4 mr-2" /> Our Team
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-foreground/80"
            >
              Meet the Innovators
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Our team brings together expertise in health sciences, technology, and design to create a comprehensive health platform that puts you in control.
            </motion.p>
          </div>
          
          <div className="grid gap-12 md:grid-cols-2 mx-auto max-w-4xl">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
                className="flex flex-col p-8 bg-card/30 backdrop-blur-sm rounded-3xl border border-border hover:border-health-primary/20 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-health-primary/5 to-health-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                
                <div className="h-24 w-24 mx-auto mb-6 flex items-center justify-center bg-health-accent/10 rounded-full relative">
                  <User className="h-12 w-12 text-health-accent/70" />
                  <span className="absolute inset-0 border border-health-accent/20 rounded-full animate-pulse"></span>
                </div>
                
                <h3 className="text-xl font-semibold mb-1 text-center">{member.name}</h3>
                <p className="text-health-primary font-medium text-sm mb-4 text-center">{member.role}</p>
                <p className="text-muted-foreground text-center flex-grow">{member.bio}</p>
                
                <div className="flex justify-center space-x-4 mt-6 pt-6 border-t border-border/50">
                  <Button size="icon" variant="ghost" className="rounded-full h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-health-primary/10">
                    <Mail className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="rounded-full h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-health-primary/10">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="rounded-full h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-health-primary/10">
                    <Twitter className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Separator className="my-8" />

      {/* Join Us Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="py-12 text-center bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-2xl p-8 border border-primary/10"
      >
        <h2 className="text-3xl font-bold mb-4">Join Our Safety Community</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
          Be part of a movement that's redefining child safety and protection for the modern age.
          Together, we can create a safer world for our children.
        </p>
        <Button size="lg" className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600">
          Start Protecting Your Child
        </Button>
      </motion.section>
    </div>
  );
} 