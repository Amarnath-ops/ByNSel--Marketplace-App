export default function FallbackDark() {
  return (
    <div className="min-h-screen w-full bg-[#0d0d0d] text-white flex flex-col items-center justify-center px-4">
      
      <div className="bg-[#1a1a1a] rounded-2xl p-8 shadow-lg border border-gray-800 max-w-md w-full text-center">
        
        <h1 className="text-3xl font-bold mb-4 text-red-400">
          ⚠ Something Went Wrong
        </h1>

        <p className="text-gray-400 mb-6">
          Don't worry, it's not you — it's us.  
          Please try refreshing the page or come back later.
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 bg-red-500 hover:bg-red-600 transition px-6 py-2 rounded-lg font-semibold"
        >
          Refresh Page
        </button>
      </div>
    </div>
  );
}
