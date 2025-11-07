import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Experience</h2>
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-start gap-4">
            <div className="bg-blue-600 p-3 rounded-lg">
              <Briefcase className="text-white" size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Internship
              </h3>
              <p className="text-lg text-blue-600 font-medium mb-2">
                XERAGO E-Biz Services Pvt. Ltd, Chennai
              </p>
              <p className="text-gray-500 mb-4">June 2025 - July 2025</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Worked on Citi Bank Australia projects using the ICMS tool</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Gained exposure to digital operations and business processes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Supported operational tasks with diligence and eagerness to learn</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
