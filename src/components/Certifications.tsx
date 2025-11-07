import { Award } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      provider: 'Infosys Springboard',
      courses: ['C Fundamentals', 'HTML5', 'CSS', 'JavaScript', 'Java'],
    },
    {
      provider: 'Cisco Networking Academy',
      courses: ['Python Essentials', 'Data Analytics Essentials'],
    },
    {
      provider: 'Deloitte',
      courses: ['Data Analytics Job Simulation'],
    },
    {
      provider: 'NPTEL',
      courses: ['Internet of Things'],
    },
  ];

  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Certifications</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-lg">
                  <Award className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {cert.provider}
                  </h3>
                  <ul className="space-y-2">
                    {cert.courses.map((course, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
