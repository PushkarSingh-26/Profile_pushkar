"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Brain, Database, Cloud, Wrench, Globe } from "lucide-react"

export default function Skills() {
  const skillCategories = [
    {
      icon: Code,
      title: "Programming Languages",
      skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL"],
      color: "blue",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      skills: ["TensorFlow", "PyTorch", "Scikit-Learn", "Transformers", "LangChain", "LangGraph", "OpenAI", "Gemini"],
      color: "purple",
    },
    {
      icon: Database,
      title: "Data & Analytics",
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Tableau", "Power BI", "MySQL", "MongoDB", "Pinecone"],
      color: "green",
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      skills: ["AWS", "Git", "GitHub", "MLflow", "Docker", "CUDA"],
      color: "orange",
    },
    {
      icon: Wrench,
      title: "Tools & Frameworks",
      skills: ["Streamlit", "Gradio", "Jupyter", "Google Colab", "N8N", "React", "Next.js"],
      color: "cyan",
    },
    {
      icon: Globe,
      title: "Other Skills",
      skills: ["German (Conversational)", "Photography", "Sketching", "Sports & Fitness", "Leadership"],
      color: "pink",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "text-blue-400 border-blue-400",
      purple: "text-purple-400 border-purple-400",
      green: "text-green-400 border-green-400",
      orange: "text-orange-400 border-orange-400",
      cyan: "text-cyan-400 border-cyan-400",
      pink: "text-pink-400 border-pink-400",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section className="py-20 px-4">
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
              Technical Skills
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A comprehensive toolkit spanning AI/ML, web development, cloud technologies, and more
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors h-full">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <category.icon className={`h-6 w-6 mr-3 ${getColorClasses(category.color).split(" ")[0]}`} />
                    <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="outline"
                        className={`text-xs ${getColorClasses(category.color)} hover:bg-opacity-10`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold mb-6 text-center text-blue-300">Certifications</h3>
          <div className="flex justify-center">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-6 text-center">
                <h4 className="text-lg font-semibold text-white mb-2">Blockchain and its Applications</h4>
                <p className="text-blue-300 mb-2">Swayam - Ministry of Education (Govt. of India)</p>
                <p className="text-gray-400 text-sm">Comprehensive course on blockchain technology and applications</p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
