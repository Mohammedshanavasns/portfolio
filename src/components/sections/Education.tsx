import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, CalendarDays } from 'lucide-react';

export function Education() {
  const education = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "University of Calicut",
      period: "2022 - 2025",
      status: "Completed"
    },
    {
      degree: "Diploma in AI and Data Science",
      institution: "M Skills",
      period: "2025 - Present",
      status: "In Progress"
    }
  ];

  const certificates = [
    "Data Analytics Job Simulation",
    "Project Management Job Simulation",
    "Data Visualisation: Empowering Business with Effective Insights",
    "ChatGPT for Everyone - Learn Prompting AI",
    "Solutions Architecture Job Simulation",
    "Crash Course: MCP For Beginners"
  ];

  return (
    <section className="py-20 px-6 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education & Certifications</h2>
          <p className="text-lg text-gray-600">Academic background and professional development</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {education.map((edu, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-6 h-6 text-blue-600 mt-1" />
                  <div className="flex-1">
                    <CardTitle className="text-xl text-gray-900">{edu.degree}</CardTitle>
                    <p className="text-lg font-semibold text-blue-600 mt-1">{edu.institution}</p>
                  </div>
                  <Badge variant={edu.status === "Completed" ? "default" : "secondary"}>
                    {edu.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-gray-600">
                  <CalendarDays className="w-4 h-4" />
                  <span>{edu.period}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certifications */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-2xl text-gray-900">Professional Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              {certificates.map((cert, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700 font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}