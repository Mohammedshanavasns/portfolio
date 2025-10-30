import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Github, Linkedin, Download } from 'lucide-react';

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shanoosshanavas@gmail.com",
      href: "mailto:shanoosshanavas@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7909181302",
      href: "tel:+917909181302"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Thrissur, Kerala, India",
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/Mohammedshanavasns",
      color: "bg-gray-800 hover:bg-gray-900"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-shanavas-ns-11ab72302/",
      color: "bg-blue-600 hover:bg-blue-700"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gray-50/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-lg text-gray-600">
            Ready to collaborate on exciting projects or discuss opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {contactInfo.map((contact, index) => {
                const IconComponent = contact.icon;
                const content = (
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{contact.label}</p>
                      <p className="text-gray-600">{contact.value}</p>
                    </div>
                  </div>
                );

                return contact.href ? (
                  <a key={index} href={contact.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </CardContent>
          </Card>

          {/* Social Links & Actions */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">Connect With Me</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <Button
                      key={index}
                      asChild
                      className={`w-full justify-start text-left ${social.color}`}
                      size="lg"
                    >
                      <a href={social.href} target="_blank" rel="noopener noreferrer">
                        <IconComponent className="w-5 h-5 mr-3" />
                        {social.label}
                      </a>
                    </Button>
                  );
                })}
              </div>

              <div className="pt-6 border-t">
                <p className="text-gray-600 mb-4">
                  Interested in working together? Let's discuss your project!
                </p>
                <Button asChild className="w-full bg-green-600 hover:bg-green-700" size="lg">
                  <a href="mailto:shanoosshanavas@gmail.com?subject=Project Collaboration">
                    <Mail className="w-5 h-5 mr-2" />
                    Send Message
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-gray-600">
            © 2025 Muhammad Shanavas NS. Built with React, TypeScript, and Tailwind CSS.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Available for freelance projects and full-time opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}