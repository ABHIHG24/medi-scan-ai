import { Link } from "react-router-dom";
import Image from "../assets/homepage.jpg";

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center min-h-[80vh] flex items-center text-white"
      style={{
        backgroundImage: `url(${Image})`,
      }}
    >
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-opacity-60 backdrop-blur-[2px]"></div>
      {/* Content */}
      <div className="relative container mx-auto px-6 md:px-14 text-center md:text-left">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold text-success drop-shadow-lg">
            AI-Powered X-Ray Diagnosis
          </h1>
          <p className="mt-4 text-lg text-gray-200 drop-shadow-md">
            Our platform analyzes your X-ray (JPG/PNG/DICOM) and provides an
            AI-generated report including disease prediction and severity
            levels.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <Link to="/xray-upload" className="btn btn-info text-lg">
              Upload Your X-ray
            </Link>
            <Link to="/consult-doctor" className="btn btn-primary text-lg">
              Consult a Doctor
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
