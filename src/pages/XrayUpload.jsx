import React, { useState } from "react";
import { useParams } from "react-router-dom"; // 🚨 import this
import axios from "axios";
import {
  Upload,
  AlertCircle,
  Activity,
  FileCheck2,
  CheckCircle,
  HeartPulse,
  Stethoscope,
  FlaskConical,
} from "lucide-react";

const XrayUpload = () => {
  const { analysisType } = useParams(); // ✅ Get the type from the route

  console.log(analysisType);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [suggestions, setSuggestions] = useState(null);
  const [heatmapUrl, setHeatmapUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      setPreviewUrl(URL.createObjectURL(uploadedFile));
      setAnalysisResult(null);
      setConfidence(null);
      setSuggestions(null);
      setHeatmapUrl(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        `http://localhost:5000/api/v1/analyze-xray/${analysisType}`, // ✅ dynamic path
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const { result, confidence } = response.data.prediction;
      const { ai_suggestions } = response.data;

      setAnalysisResult(result);
      setConfidence(confidence);
      const parsedSuggestions = JSON.parse(ai_suggestions.replace(/```/g, ""));
      setSuggestions(parsedSuggestions);

      if (response.data.heatmapUrl) setHeatmapUrl(response.data.heatmapUrl);
    } catch (error) {
      console.error("Error analyzing image:", error);
      setAnalysisResult("Error analyzing image");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            Chest X-Ray Diagnosis
          </h1>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Upload your chest X-ray image for AI-powered analysis and
            personalized medical recommendations.
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upload Section */}
            <div className="space-y-6">
              <div className="form-control">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload X-Ray Image
                </label>
                <div className="flex items-center justify-center w-full">
                  <label className="flex flex-col w-full h-64 border-4 border-dashed hover:border-gray-400 hover:bg-gray-50 transition-all rounded-xl cursor-pointer">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-full h-full object-contain p-2 rounded-lg"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-12 h-12 text-gray-400 mb-3" />
                        <p className="text-sm text-gray-500">
                          PNG, JPG, or DICOM (MAX. 25MB)
                        </p>
                      </div>
                    )}
                    <input
                      type="file"
                      className="opacity-0"
                      accept=".jpg,.jpeg,.png,.dcm"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!file || isAnalyzing}
                className={`w-full py-3 px-6 flex items-center justify-center font-medium rounded-lg text-white transition-colors ${
                  isAnalyzing
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {isAnalyzing ? (
                  <span className="flex items-center">
                    <Activity className="animate-spin mr-2 h-5 w-5" />
                    Analyzing...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Activity className="mr-2 h-5 w-5" />
                    Start Analysis
                  </span>
                )}
              </button>
            </div>

            {/* Results Section */}
            <div className="space-y-6">
              {/* Diagnosis Header */}
              {suggestions && (
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <div className="flex items-center mb-3">
                    <CheckCircle className="w-6 h-6 text-blue-600 mr-2" />
                    <h3 className="text-xl font-semibold text-gray-900">
                      {suggestions.disease} Detected
                    </h3>
                  </div>
                  <p className="text-lg font-medium text-blue-800">
                    Confidence: {suggestions.confidence}
                  </p>
                </div>
              )}

              {/* Suggestions Sections */}
              {suggestions?.suggestions && (
                <div className="space-y-6">
                  {/* Immediate Actions */}
                  <div className="bg-green-50 p-5 rounded-xl border border-green-200">
                    <div className="flex items-center mb-3">
                      <HeartPulse className="w-5 h-5 text-green-600 mr-2" />
                      <h4 className="font-semibold text-gray-900">
                        Immediate Actions
                      </h4>
                    </div>
                    <ul className="space-y-2 pl-1">
                      {suggestions.suggestions.immediate_actions?.map(
                        (action, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span className="text-gray-700">{action}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Potential Causes */}
                  <div className="bg-amber-50 p-5 rounded-xl border border-amber-200">
                    <div className="flex items-center mb-3">
                      <FlaskConical className="w-5 h-5 text-amber-600 mr-2" />
                      <h4 className="font-semibold text-gray-900">
                        Potential Causes
                      </h4>
                    </div>
                    <ul className="space-y-2 pl-1">
                      {suggestions.suggestions.potential_causes?.map(
                        (cause, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-amber-600 mr-2">•</span>
                            <span className="text-gray-700">{cause}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Next Steps */}
                  <div className="bg-purple-50 p-5 rounded-xl border border-purple-200">
                    <div className="flex items-center mb-3">
                      <Stethoscope className="w-5 h-5 text-purple-600 mr-2" />
                      <h4 className="font-semibold text-gray-900">
                        Recommended Next Steps
                      </h4>
                    </div>
                    <ul className="space-y-2 pl-1">
                      {suggestions.suggestions.next_steps?.map(
                        (step, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-purple-600 mr-2">•</span>
                            <span className="text-gray-700">{step}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Important Notes */}
                  <div className="bg-rose-50 p-5 rounded-xl border border-rose-200">
                    <div className="flex items-center mb-3">
                      <AlertCircle className="w-5 h-5 text-rose-600 mr-2" />
                      <h4 className="font-semibold text-gray-900">
                        Important Notes
                      </h4>
                    </div>
                    <ul className="space-y-2 pl-1">
                      {suggestions.suggestions.important_notes?.map(
                        (note, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-rose-600 mr-2">•</span>
                            <span className="text-gray-700">{note}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Heatmap Section */}
          {heatmapUrl && (
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold text-gray-900">
                  AI Detection Heatmap
                </h3>
                <p className="mt-1 text-gray-500">
                  Visual representation of areas with detected abnormalities
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl">
                <img
                  src={heatmapUrl}
                  alt="AI Heatmap"
                  className="w-full max-w-3xl mx-auto rounded-lg shadow-sm"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default XrayUpload;
