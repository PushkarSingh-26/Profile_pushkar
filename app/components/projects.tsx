"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Calendar } from "lucide-react"

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = ["all", "ai-ml", "web-dev", "automation"]

  const projects = [
    {
      id: 1,
      title: "AI Agent for Automating Corporate Workload",
      category: "automation",
      description:
        "Built a suite of AI agents to automate business processes across HR, Sales, Data Analysis, and Customer Feedback using N8N, Langchain & Langraph",
      technologies: ["N8N", "Langchain", "Langraph", "OpenAI", "Gemini", "Pinecone", "SerpAPI"],
      date: "Nov 2024 - Present",
      status: "In Progress",
      features: [
        "End-to-End HR Automation with RAG and multimodal models",
        "Sales and Lead Automation with CRM integration",
        "Real-time sentiment analysis and visual reports",
      ],
    },
    {
      id: 2,
      title: "WatchOut – Deep Learning Surveillance System",
      category: "ai-ml",
      description:
        "A modern surveillance solution leveraging YOLOv8 for high-speed person detection with ByteTracker multi-object tracking",
      technologies: ["YOLOv8", "PyTorch", "CUDA", "Gradio", "OpenCV", "AWS S3", "Twilio"],
      date: "June 2025",
      status: "Completed",
      features: [
        "Real-time person detection and tracking",
        "Browser-accessible interface via Gradio",
        "Automatic footage upload to Amazon S3",
        "SMS alerts with surveillance clips",
      ],
    },
    {
      id: 3,
      title: "Customer Churn Analysis & Prediction System",
      category: "ai-ml",
      description:
        "Built a comprehensive system for telecom customer churn prediction with interactive dashboards and MLOps pipeline",
      technologies: ["Python", "SQL Server", "Power BI", "MLflow", "Random Forest", "XGBoost", "LightGBM"],
      date: "Feb 2025",
      status: "Completed",
      features: [
        "Robust ETL pipeline for data processing",
        "Interactive Power BI dashboards",
        "End-to-end MLOps pipeline with model tracking",
        "Deployed top-performing prediction model",
      ],
    },
    {
      id: 4,
      title: "Financial News Sentiment Analysis for Stock Prediction",
      category: "ai-ml",
      description:
        "Research project integrating sentiment analysis from financial news to enhance stock market prediction accuracy",
      technologies: ["Python", "NLP", "TensorFlow", "Financial APIs", "Sentiment Analysis"],
      date: "2024",
      status: "Research Paper",
      features: [
        "Real-time financial news processing",
        "Advanced sentiment analysis models",
        "Stock market prediction enhancement",
        "Published research findings",
      ],
    },
  ]

  const filteredProjects = projects.filter((project) =>
    selectedCategory === "all" ? true : project.category === selectedCategory,
  )

  return (
    <section className="py-20 px-4 bg-slate-900/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6 text-white">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A showcase of my technical projects spanning AI/ML, automation, and web development
          </p>
        </motion.div>

        <div className="mb-12 flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`text-sm capitalize ${
                selectedCategory === category
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "border-slate-600 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {category.replace("-", "/")}
            </Button>
          ))}
        </div>

        <motion.div layout className="grid gap-8 lg:grid-cols-2">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-semibold text-white leading-tight">{project.title}</h3>
                      <Badge
                        variant={project.status === "In Progress" ? "default" : "secondary"}
                        className={`${project.status === "In Progress" ? "bg-green-600" : "bg-gray-600"} whitespace-nowrap`}
                      >
                        {project.status}
                      </Badge>
                    </div>

                    <div className="flex items-center text-gray-400 text-sm mb-4">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{project.date}</span>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-blue-300 mb-2">Key Features:</h4>
                      <ul className="text-sm text-gray-300 space-y-1">
                        {project.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-blue-400 mr-2">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <Badge key={index} variant="outline" className="text-xs border-blue-400 text-blue-300">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700 bg-transparent"
                      >
                        <Github className="h-4 w-4 mr-1" />
                        Code
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
