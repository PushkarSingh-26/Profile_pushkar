"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Brain, Trophy, Users } from "lucide-react"

export default function About() {
  const highlights = [
    {
      icon: Brain,
      title: "AI/ML Expertise",
      description:
        "Specialized in deep learning, NLP, and computer vision with hands-on experience in PyTorch and TensorFlow",
    },
    {
      icon: Code,
      title: "Cloud Engineering",
      description:
        "Proficient in Python, Java, and modern web technologies with cloud engineering expertise and AWS proficiency for scalable solutions",
    },
    {
      icon: Trophy,
      title: "Award Winner",
      description: "National level competition winner with multiple recognitions in ML and innovation",
    },
    {
      icon: Users,
      title: "Leadership",
      description: "Club President and team leader with experience in managing technical projects and teams",
    },
  ]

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
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">About Me</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate Computer Science student with a strong foundation in AI/ML and web development. Currently
            pursuing my Master's at SRM Institute with a 9.67 CGPA, I combine academic excellence with practical
            experience in building intelligent systems and user-centric applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors h-full">
                <CardContent className="p-6 text-center">
                  <item.icon className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-white">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
