import React from "react";

const About = () => {
  const corporateValues = [
    {
      title: "Innovation",
      desc: "We push boundaries to create next-generation solutions.",
    },
    {
      title: "Integrity",
      desc: "Honesty and transparency guide every partnership we build.",
    },
    {
      title: "Inclusivity",
      desc: "Diverse perspectives fuel our team's creative engine.",
    },
  ];
  return (
    <div>
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              About Our <span
              className="
                        text-rose-600"
            >
              Restaurant
            </span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Empowering modern businesses with digital excellence and visionary
              strategies.
            </p>
          </div>

          {/* 2-Column Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Story Text */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800">Our Journey</h3>
              <p className="text-gray-600 leading-relaxed">
                Founded with the vision to revolutionize operational software,
                we provide state-of-the-art architectures designed to stand the
                test of time. We believe in crafting intuitive designs paired
                with complex engineering.
              </p>

              {/* Core Values List Block */}
              <div className="mt-8 space-y-4">
                {corporateValues.map((value) => (
                  <div key={value.title} className="flex gap-4">
                    <div className="shrink-0 flex items-center justify-center h-10 w-10 rounded-md bg-rose-600 text-white font-bold">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">
                        {value.title}
                      </h4>
                      <p className="mt-1 text-sm text-gray-500">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Visual Mockup */}
            <div className="relative h-64 sm:h-96 rounded-xl overflow-hidden shadow-xl lg:h-full min-h-87.5">
              <img
                src="https://plus.unsplash.com/premium_photo-1673108852141-e8c3c22a4a22?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Our collaborative work team"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
