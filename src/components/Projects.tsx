import { FolderOpen } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Projects</h2>
        <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-start gap-4">
            <div className="bg-blue-600 p-3 rounded-lg">
              <FolderOpen className="text-white" size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Multilingual Telemedicine Platform
              </h3>
              <p className="text-gray-700 leading-relaxed">
                A multilingual telemedicine platform improving rural healthcare access through
                AI-assisted consultations and offline digital records. This innovative solution
                bridges the healthcare gap by providing accessible medical consultations and
                maintaining comprehensive digital health records for underserved communities.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Healthcare
                </span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  AI
                </span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  Telemedicine
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
