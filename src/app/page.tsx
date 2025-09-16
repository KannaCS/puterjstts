import TextToSpeech from "../components/TextToSpeech";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Puter Text-to-Speech Demo
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Convert any text to speech using Puter&apos;s AI-powered TTS service
          </p>
        </div>
        
        <TextToSpeech />
        
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Powered by{" "}
            <a 
              href="https://puter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Puter.js
            </a>
            {" "}and{" "}
            <a 
              href="https://nextjs.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Next.js
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
