import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, MapPin } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: "AI Software Developer",
      company: "Artcl.in",
      location: "Palakkad",
      period: "07/2025 - Present",
      responsibilities: [
        "Developing AI-powered software solutions and applications",
        "Software testing and developing, AI automations",
        "Proactively managed customer-driven requirement gathering and system improvements",
        "Work on Docker containerization"
      ]
    },
    {
      title: "Python Django Intern",
      company: "Techno Dot Academy",
      location: "Kerala",
      period: "2022 - 2025",
      responsibilities: [
        "Created and operated full-stack web applications with Django and Python",
        "Combined front-end elements (HTML, CSS, JavaScript) with server-side code",
        "Handled secure user authentication/authorization",
        "Created and tweaked relational databases (PostgreSQL, MySQL)",
        "Worked in Agile/Scrum development processes using Git"
      ]
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Experience</h2>
          <p className="text-lg text-gray-600">My journey in software development and AI</p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl text-blue-600">{exp.title}</CardTitle>
                    <p className="text-xl font-semibold text-gray-800 mt-1">{exp.company}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <CalendarDays className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-800">Key Responsibilities:</h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Hands-on Experience Section */}
        <Card className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-blue-600">Hands-on Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 text-lg">
              Python Full Stack Developer Intern and AI Software Developer intern experience with real-world projects
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}