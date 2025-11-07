import { Mail, Phone, Linkedin, Languages } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="text-blue-600" size={24} />
                <span className="text-lg">7397326295</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="text-blue-600" size={24} />
                <span className="text-lg">jeromejestin47@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Linkedin className="text-blue-600" size={24} />
                <a href="https://www.linkedin.com/in/jerome-jestin-b8140b292/" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-blue-600 transition-colors">
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">Languages</h3>
            <div className="flex items-center gap-3 text-gray-700">
              <Languages className="text-blue-600" size={24} />
              <span className="text-lg">English, Tamil</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
