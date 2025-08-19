import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const analyses = [
  {
    id: 1,
    title: "Chest X-Ray Diagnosis (Pneumonia)",
    description:
      "Detect lung diseases, infections, and abnormalities with AI-powered X-ray analysis. Our system provides real-time results and identifies critical conditions, helping radiologists and doctors make faster decisions.",
    path: "/analyze-xray/pneumonia",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Bone Fracture Detection",
    description:
      "AI-powered detection of fractures in bone X-rays, ensuring precise identification of even hairline fractures. Get an instant and reliable report for better diagnosis.",
    path: "/analyze-xray/bone-fracture",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Dental X-Ray Analysis",
    description:
      "Identify cavities, infections, and dental issues using AI. Get automated reports to assist dentists in providing better treatments.",
    path: "/analyze-xray/dental-xray",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    title: "Tumor Detection",
    description:
      "Early-stage tumor identification with AI models, helping doctors detect abnormalities before symptoms appear. AI-driven insights enhance medical decision-making.",
    path: "/analyze-xray/tumor-detection",
    image:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    title: "Joint Damage Analysis",
    description:
      "Check for arthritis, cartilage loss, and joint damage using deep learning techniques. AI ensures accurate and fast detection of potential joint issues.",
    path: "/analyze-xray/joint-damage",
    image:
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80",
  },
];

const truncateText = (text, wordLimit) => {
  const words = text.split(" ");
  return words.length > wordLimit
    ? words.slice(0, wordLimit).join(" ") + "..."
    : text;
};

const AnalysisList = () => {
  return (
    <section className="py-24 bg-base-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">
            AI-Powered X-Ray Analysis
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our comprehensive range of AI-powered X-ray analysis
            services.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {analyses.map((analysis) => (
            <Link
              to={analysis.path}
              key={analysis.id}
              className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 group flex flex-col"
            >
              <figure className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img
                  src={analysis.image}
                  alt={analysis.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                />
              </figure>

              <div className="card-body p-6 flex-1 flex flex-col">
                <h3 className="card-title text-xl font-semibold text-secondary group-hover:text-primary transition-colors">
                  {analysis.title}
                </h3>
                <p className="text-gray-600 mb-4 flex-1">
                  {truncateText(analysis.description, 25)}
                </p>
                <div className="flex items-center text-primary font-semibold group-hover:text-primary-focus transition-colors">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnalysisList;
