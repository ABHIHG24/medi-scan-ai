const About = () => {
  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-12">
          <div className="hero bg-base-100 shadow-lg rounded-lg p-10">
            <div className="hero-content flex-col lg:flex-row gap-10">
              {/* Text Content */}
              <div className="lg:w-1/2">
                <h1 className="text-4xl md:text-5xl font-bold text-primary">
                  About MediScan AI
                </h1>
                <p className="mt-6 text-lg text-base-content leading-relaxed">
                  MediScan AI leverages cutting-edge AI technology to provide
                  advanced X-ray diagnostics and personalized healthcare
                  insights. Our platform analyzes your X-ray images
                  (JPG/PNG/DICOM) quickly and accurately, empowering you to take
                  control of your health.
                </p>
                <p className="mt-4 text-lg text-base-content leading-relaxed">
                  Our mission is to revolutionize healthcare by making
                  diagnostics accessible and efficient. With real-time analysis
                  and expert recommendations, we help you stay informed and
                  proactive about your health.
                </p>
              </div>

              {/* Video Section */}
              <div className="lg:w-1/2">
                <div className="bg-black rounded-xl overflow-hidden shadow-xl">
                  <iframe
                    className="w-full h-64 md:h-80"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                    title="MediScan AI Introduction Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary">
            Advanced Features for Your Health
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-base-100 shadow-md rounded-xl p-6 text-center border border-gray-200"
              >
                <h3 className="text-xl font-semibold text-primary">
                  {feature.title}
                </h3>
                <p className="mt-3 text-base text-base-content leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const features = [
  {
    title: "AI Analysis",
    description:
      "Advanced machine learning algorithms analyze your X-rays with high accuracy.",
  },
  {
    title: "24/7 AI Assistant",
    description:
      "Get instant answers to your medical queries through our AI chatbot.",
  },
  {
    title: "Health Tracking",
    description:
      "Monitor your progress and maintain detailed health records efficiently.",
  },
  {
    title: "Secure Platform",
    description:
      "Your health data is protected with enterprise-grade security measures.",
  },
  {
    title: "Expert Consultation",
    description:
      "Connect with qualified healthcare professionals for second opinions.",
  },
  {
    title: "Easy Upload",
    description:
      "Support for various X-ray formats including DICOM files for seamless uploads.",
  },
];

export default About;
