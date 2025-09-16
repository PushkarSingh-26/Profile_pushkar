"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Briefcase, Calendar, MapPin } from "lucide-react"

export default function Experience() {
  const experiences = [
    {
      title: "Mobile App Designer and AI/ML Developer Intern",
      company: "Rento India",
      location: "Remote",
      duration: "Apr 2025 - Present",
      type: "Current",
      description:
        "Designing mobile app interfaces and developing AI/ML models for enhanced user experience and business intelligence",
    },
    {
      title: "AWS Cloud Engineer Intern",
      company: "Globtier Infotech Pvt. Ltd",
      location: "Noida office",
      duration: "June 2023 - July 2023",
      type: "Completed",
      description:
        "Developed cloud-native applications on AWS, implemented infrastructure as code, and designed scalable cloud architectures with modern UI/UX principles",
    },
  ]

  const leadership = [
    {
      title: "LiveWires (Tech Oriented) Club President",
      organization: "SRM IST, KTR",
      duration: "2024 - 2025",
      description: "Leading technical initiatives and organizing tech events for 500+ members",
    },
    {
      title: "Placement Committee Ex Head Member",
      organization: "SRM IST, KTR",
      duration: "2024",
      description: "Coordinated placement activities and mentored students for technical interviews",
    },
    {
      title: "AIIT Sports Vice President",
      organization: "Amity University Noida",
      duration: "2022 - 2024",
      description: "Managed sports activities and represented university in national competitions",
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
          <h2 className="text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Experience & Leadership
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Professional Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-blue-300">Professional Experience</h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center">
                          <Briefcase className="h-5 w-5 text-blue-400 mr-2 mt-1" />
                          <div>
                            <h4 className="text-lg font-semibold text-white">{exp.title}</h4>
                            <p className="text-blue-300 font-medium">{exp.company}</p>
                          </div>
                        </div>
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            exp.type === "Current" ? "bg-green-900 text-green-300" : "bg-gray-700 text-gray-300"
                          }`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-300 text-sm mb-3">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{exp.location}</span>
                        <span className="mx-2">•</span>
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{exp.duration}</span>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">{exp.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Leadership Experience */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-purple-300">Leadership Roles</h3>
            <div className="space-y-6">
              {leadership.map((role, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <Briefcase className="h-5 w-5 text-purple-400 mr-2" />
                        <div>
                          <h4 className="text-lg font-semibold text-white">{role.title}</h4>
                          <p className="text-purple-300 font-medium">{role.organization}</p>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-300 text-sm mb-3">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{role.duration}</span>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">{role.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
