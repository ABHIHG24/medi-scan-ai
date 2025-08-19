import Hero from "../components/Hero";
import CTASection from "../components/CTASection";

const Home = () => {
  return (
    <div className="bg-base-200 min-h-screen flex flex-col">
      {/* Hero Section */}
      <Hero />

      {/* CTA Section */}
      <section className="py-10 bg-base-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-error mb-6">
            Explore Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CTASection
              title="Breast Cancer Detection"
              description="Upload your mammogram for AI analysis."
              link="/breast-cancer"
            />
            <CTASection
              title="Chest X-Ray Analysis"
              description="Detect lung diseases including pneumonia and TB."
              link="/chest-xray"
            />
            <CTASection
              title="Joint X-Ray Diagnosis"
              description="Check for arthritis and other joint issues."
              link="/joint-xray"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
