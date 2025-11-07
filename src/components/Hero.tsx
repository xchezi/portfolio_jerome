import { Download, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            Jerome Jestin A.
          </h1>
          <p className="text-2xl md:text-3xl text-blue-600 font-semibold mb-6">
            Aspiring Data Analytics Professional
          </p>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Pre-final year student at SRM Easwari College with strong interest and hands-on experience
            in data analytics, eager to apply knowledge and grow in the field.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">

            <a
              href="https://www.linkedin.com/in/jerome-jestin-b8140b292/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-all hover:scale-105 shadow-lg"
            >
              <Linkedin size={20} />
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
