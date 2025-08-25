export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[85vh] text-center px-6 bg-gradient-to-br from-indigo-50 to-white">
      <h1 className="text-5xl font-extrabold text-indigo-700 mb-6 drop-shadow-sm">
        Welcome to NyayAI ⚖️
      </h1>
      <p className="text-xl text-gray-700 max-w-2xl leading-relaxed mb-8">
        Your AI-powered Legal Rights Assistant.  
        Get quick answers, generate legal documents, and access emergency help whenever you need.
      </p>
      <div className="flex gap-4">
        <a
          href="/chat"
          className="px-6 py-3 bg-indigo-600 text-white rounded-full text-lg font-medium shadow-md hover:bg-indigo-700 transition"
        >
          Start Chat
        </a>
        <a
          href="/templates"
          className="px-6 py-3 border border-indigo-600 text-indigo-700 rounded-full text-lg font-medium hover:bg-indigo-50 transition"
        >
          Explore Docs
        </a>
      </div>
    </div>
  );
}
