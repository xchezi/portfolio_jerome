import { Code } from 'lucide-react';

export default function Skills() {
  const skills = [
    { name: 'Python', level: 85 },
    { name: 'MySQL', level: 80 },
    { name: 'Power BI', level: 75 },
    { name: 'MS Excel', level: 85 },
    { name: 'Data Analytics', level: 80 },
    { name: 'IoT Basics', level: 70 },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Skills</h2>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <Code className="text-blue-600" size={28} />
              <h3 className="text-2xl font-semibold text-gray-900">Programming & Tools</h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-blue-600">•</span>
                <span>Python</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">•</span>
                <span>MySQL</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">•</span>
                <span>Power BI</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">•</span>
                <span>MS Excel</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <Code className="text-blue-600" size={28} />
              <h3 className="text-2xl font-semibold text-gray-900">Technical Concepts</h3>
            </div>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-blue-600">•</span>
                <span>Data Analytics Essentials</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">•</span>
                <span>IoT Basics</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-600">•</span>
                <span>Business Process Operations</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Skill Proficiency</h3>
          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700 font-medium">{skill.name}</span>
                  <span className="text-blue-600 font-semibold">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
