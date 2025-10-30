import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink, Eye, Mail } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: "Face Alert - ML Based Face Recognition System",
      description: "Developed a machine learning-based face detection and recognition system using Python and OpenCV. Integrated real-time webcam feed and triggered email alerts for identified individuals.",
      technologies: ["Python", "OpenCV", "Machine Learning", "Computer Vision", "Email Integration"],
      period: "Academic Project",
      features: [
        "Real-time face detection and recognition",
        "Webcam integration for live monitoring",
        "Automated email alert system",
        "Machine learning model training",
        "User-friendly interface"
      ]
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-lg text-gray-600">Showcasing my technical expertise and problem-solving skills</p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-blue-600 mb-2">{project.title}</CardTitle>
                    <Badge variant="outline" className="mb-4">{project.period}</Badge>
                    <p className="text-gray-700 text-lg leading-relaxed">{project.description}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Technologies */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-blue-100 text-blue-800">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Key Features:</h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <Button asChild variant="default" className="bg-blue-600 hover:bg-blue-700">
                    <a href="https://github.com/Mohammedshanavasns" target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      View on GitHub
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Professional Summary */}
        <Card className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-blue-600">Professional Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 text-lg leading-relaxed">
              Passionate AI Developer with hands-on experience in machine learning, deep learning, and data-driven model deployment. 
              Motivated and detail-focused Back-End Developer with a solid grasp of Python programming principles and practical experience 
              in Django-based development. Skilled in contributing to the creation of web applications and RESTful APIs, with a track record 
              of effective collaboration alongside front-end teams. Adept at turning data into actionable insights and deploying scalable 
              AI models in production environments. Seeking to leverage technical expertise in a full-time role within a fast-paced and 
              innovative IT services environment.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}