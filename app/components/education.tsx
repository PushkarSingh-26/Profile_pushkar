"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Calendar, Award } from "lucide-react"

export default function Education() {
  const education = [
    {
      degree: "Master of Computer Application",
      institution: "SRM Institute of Science and Technology, KTR",
      duration: "2024 - 2026",
      cgpa: "9.67",
      status: "Current",
    },
    {
      degree: "Bachelor of Computer Applications",
      institution: "Amity University Noida",
      duration: "2021 - 2024",
      cgpa: "7.89",
      status: "Completed",
    },
  ]

  return (
    <section className="py-20 px-4 bg-slate-900/30">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6 text-white">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <GraduationCap className="h-5 w-5 text-blue-400 mr-2" />
                        <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                      </div>
                      <p className="text-blue-300 font-medium mb-2">{edu.institution}</p>
                      <div className="flex items-center text-gray-300 text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{edu.duration}</span>
                        <span className="mx-2">•</span>
                        <span className={edu.status === "Current" ? "text-green-400" : "text-gray-300"}>
                          {edu.status}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 md:text-right">
                      <div className="flex items-center md:justify-end">
                        <Award className="h-5 w-5 text-yellow-400 mr-2" />
                        <span className="text-2xl font-bold text-yellow-400">{edu.cgpa}</span>
                        <span className="text-gray-300 ml-1">CGPA</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
