import { useState } from 'react';
import { WaferUploadZone } from './components/WaferUploadZone';
import { ResultsPanel } from './components/ResultsPanel';
import { Cpu, Zap } from 'lucide-react';

export default function App() {
  const [uploadedImage, setUploadedImage] = useState<string | null>("https://images.unsplash.com/photo-1699466521277-2e87fbb3b537?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxpY29uJTIwd2FmZXIlMjBkZWZlY3QlMjBpbnNwZWN0aW9ufGVufDF8fHx8MTc3NDYyMDk5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral");
  const [showResults, setShowResults] = useState(true);

  const mockResults = {
    defectPattern: 'Center' as const,
    predictedYield: 76.3,
    failureProbability: 23.7,
    defectCount: 1,
    defectSize: '383×417px',
    numberOfClusters: 2,
    density: 0.42,
    clusterSize: 3.8
  };

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImage(reader.result as string);
      // Simulate processing delay
      setTimeout(() => {
        setShowResults(true);
      }, 1000);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <header className="border-b border-gray-800 bg-[#1a1a1a]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00bfff] to-[#0080ff] flex items-center justify-center shadow-lg shadow-[#00bfff]/20">
                <Cpu className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  WAFER DEFECT DETECTION
                </h1>
                <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                  Advanced semiconductor quality assurance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#00bfff]/10 border border-[#00bfff]/30">
              <Zap className="w-4 h-4 text-[#00bfff]" />
              <span className="text-sm font-semibold text-[#00bfff]">YOLOv8m</span>
              <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {showResults && uploadedImage ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
            {/* Left Column - Analyzed Image */}
            <div className="space-y-3">
              <div>
                <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#00bfff]/10 flex items-center justify-center">
                    <span className="text-[#00bfff] font-bold text-sm">1</span>
                  </div>
                  Analyzed Wafer
                </h2>
                <p className="text-xs text-gray-400 ml-9">
                  Uploaded wafer image processed by YOLOv8m
                </p>
              </div>
              <div className="bg-[#252525] rounded-lg p-3 border border-gray-800">
                <div className="relative">
                  <img 
                    src={uploadedImage} 
                    alt="Analyzed wafer" 
                    className="w-full h-auto rounded-lg"
                  />
                  <div className="absolute top-2 right-2 px-2 py-1 rounded-lg bg-[#00ff88]/90 backdrop-blur-sm">
                    <span className="text-xs font-bold text-black">PROCESSED</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Analysis Results */}
            <div className="space-y-3">
              <div>
                <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#00bfff]/10 flex items-center justify-center">
                    <span className="text-[#00bfff] font-bold text-sm">2</span>
                  </div>
                  Analysis Results
                </h2>
                <p className="text-xs text-gray-400 ml-9">
                  Comprehensive defect detection report
                </p>
              </div>
              <ResultsPanel results={mockResults} uploadedImage={uploadedImage} />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Left Column - Upload Zone */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#00bfff]/10 flex items-center justify-center">
                    <span className="text-[#00bfff] font-bold">1</span>
                  </div>
                  Upload Wafer Image
                </h2>
                <p className="text-sm text-gray-400 ml-10">
                  Drop your wafer image to begin automated defect detection
                </p>
              </div>
              <WaferUploadZone 
                onImageUpload={handleImageUpload}
                uploadedImage={uploadedImage}
              />

              {/* Info Cards */}
              <div className="space-y-4 mt-6">
                <div className="bg-[#252525] rounded-lg p-5 border border-gray-800">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-[#00bfff]/10 flex items-center justify-center">
                        <Cpu className="w-6 h-6 text-[#00bfff]" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">AI-Powered Detection</h3>
                      <p className="text-sm text-gray-400">
                        Utilizing YOLOv8m deep learning model for real-time defect identification
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#252525] rounded-lg p-5 border border-gray-800">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-[#00bfff]/10 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-[#00bfff]" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Instant Analysis</h3>
                      <p className="text-sm text-gray-400">
                        Get comprehensive yield predictions and defect classifications in seconds
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Awaiting Results */}
            <div>
              <div className="h-full min-h-[400px] bg-[#252525] rounded-lg border-2 border-dashed border-gray-800 flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-[#00bfff]/5 flex items-center justify-center mx-auto mb-4">
                    <Cpu className="w-10 h-10 text-gray-600" />
                  </div>
                  <p className="text-lg font-medium text-gray-500">
                    Awaiting wafer image upload
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Results will appear here after processing
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2026 Wafer Defect Detection. Advanced semiconductor quality control.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Powered by</span>
              <span className="px-2 py-1 rounded bg-[#00bfff]/10 text-[#00bfff] font-medium">
                YOLOv8m
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}