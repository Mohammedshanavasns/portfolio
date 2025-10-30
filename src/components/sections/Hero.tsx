import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SkillBadge } from '@/components/ui/skill-badge';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export function Hero() {
  const skills = ['Python', 'Django', 'AI Development', 'Full Stack', 'Machine Learning', 'Docker'];

  return (
    <section className="min-h-screen flex items-center justify-center p-6">
      <Card className="max-w-4xl w-full p-8 bg-white/90 backdrop-blur-sm shadow-xl border-0">
        <div className="text-center space-y-8">
          {/* Profile Image */}
          <div className="relative inline-block">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg">
              <img 
                src="/assets/profile.jpg" 
                alt="Muhammad Shanavas NS"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white"></div>
          </div>

          {/* Name and Title */}
          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-blue-600 tracking-tight">
              MUHAMMAD SHANAVAS
            </h1>
            <p className="text-xl text-gray-600 font-medium">
              AI Software Developer & Python Full Stack Developer
            </p>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {skills.map((skill) => (
              <SkillBadge key={skill}>{skill}</SkillBadge>
            ))}
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>+91 7909181302</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span>shanoosshanavas@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Thrissur, Kerala</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <Button asChild variant="default" className="bg-blue-600 hover:bg-blue-700">
              <a href="https://github.com/Mohammedshanavasns" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline" className="border-gray-300 hover:bg-gray-50">
              <a href="https://www.linkedin.com/in/muhammad-shanavas-ns-11ab72302/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </Card>
    </section>
  );
}