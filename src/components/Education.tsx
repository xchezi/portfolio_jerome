import { GraduationCap } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Education</h2>
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <GraduationCap className="text-blue-600" size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Bachelor of Engineering (B.E.)
                </h3>
                <p className="text-lg text-blue-600 font-medium mb-2">
                  Computer Science and Engineering
                </p>
                <p className="text-gray-600 mb-2">SRM Easwari Engineering College</p>
                <p className="text-gray-500">2023 - 2027</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <GraduationCap className="text-blue-600" size={32} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Higher Secondary School
                </h3>
                <p className="text-gray-600 mb-2">Velammal Matriculation Higher Secondary School</p>
                <p className="text-gray-500">2023</p>
                <p className="text-blue-600 font-medium mt-2">Percentage: 82%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
