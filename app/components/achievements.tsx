"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Award, Medal, Star } from "lucide-react"

export default function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: "Best Innovation Award Winner",
      event: "National Level Machine Learning Datathon",
      organizer: "IntellectA",
      type: "National",
      color: "yellow",
    },
    {
      icon: Medal,
      title: "1st Runner Up",
      event: "Inter University Project Presentation (INFINITRIX)",
      organizer: "Loyola College, Chennai",
      type: "Inter-University",
      color: "silver",
    },
    {
      icon: Star,
      title: "Top 25",
      event: "UST Global Sight 2.0 Competition",
      organizer: "UST Global",
      type: "National",
      color: "blue",
    },
    {
      icon: Award,
      title: "Special Category Award Winner",
      event: "SRM Project Expo 2025",
      organizer: "SRM IST, KTR",
      type: "University",
      color: "purple",
    },
    {
      icon: Trophy,
      title: "Bronze Certificate",
      event: "PAN India Web Scraping Challenge",
      organizer: "S.A. College of Arts & Science",
      type: "National",
      color: "bronze",
    },
    {
      icon: Medal,
      title: "1st Runner Up",
      event: "TECHZOOM 2025",
      organizer: "SRM IST, KTR",
      type: "University",
      color: "silver",
    },
  ]

  const sportsAchievements = [
    { medal: "Gold", count: 4, level: "National", sport: "Karate" },
    { medal: "Gold", count: 3, level: "State", sport: "Karate" },
    { medal: "Silver", count: 2, level: "State", sport: "Karate" },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      yellow: "text-yellow-400 bg-yellow-400/10 border-yellow-400",
      silver: "text-gray-300 bg-gray-300/10 border-gray-300",
      blue: "text-blue-400 bg-blue-400/10 border-blue-400",
      purple: "text-purple-400 bg-purple-400/10 border-purple-400",
      bronze: "text-orange-400 bg-orange-400/10 border-orange-400",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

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
              Achievements & Awards
            </span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Recognition for excellence in technology competitions and sports at national and international levels
          </p>
        </motion.div>

        {/* Technical Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center text-blue-300">Technical Competitions</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors h-full">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <achievement.icon className={`h-8 w-8 ${getColorClasses(achievement.color).split(" ")[0]}`} />
                      <Badge variant="outline" className={`text-xs ${getColorClasses(achievement.color)}`}>
                        {achievement.type}
                      </Badge>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">{achievement.title}</h4>
                    <p className="text-blue-300 font-medium mb-1">{achievement.event}</p>
                    <p className="text-gray-400 text-sm">{achievement.organizer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sports Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold mb-8 text-center text-purple-300">Sports Excellence</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {sportsAchievements.map((sport, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-4">
                    <Medal className={`h-12 w-12 ${sport.medal === "Gold" ? "text-yellow-400" : "text-gray-300"}`} />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{sport.count}</div>
                  <div
                    className={`text-lg font-semibold mb-1 ${
                      sport.medal === "Gold" ? "text-yellow-400" : "text-gray-300"
                    }`}
                  >
                    {sport.medal} Medals
                  </div>
                  <div className="text-purple-300 font-medium">{sport.level} Level</div>
                  <div className="text-gray-400 text-sm mt-1">{sport.sport}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
