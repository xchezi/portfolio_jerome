import { Award, Trophy } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: 'Smart India Hackathon 2025',
      description: 'Shortlisted for Round 2 in college-level with MedTech project',
      icon: Trophy,
    },
    {
      title: 'TVS Credit Hackathon 2025',
      description: 'Cleared Round 1 showcasing problem-solving and teamwork',
      icon: Award,
    },
    {
      title: "L'Oreal Hackathon 2025",
      description: 'Worked on creative tech solutions in business case challenges',
      icon: Award,
    },
    {
      title: 'Walmart Hackathon 2025',
      description: 'Participated in data-driven problem-solving and innovative product idea challenges',
      icon: Award,
    },
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Hackathons & Achievements</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon className="text-blue-600" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
