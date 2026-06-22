export default function Header({ exportReport }) {
  return (
    <header className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-5xl font-black bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
          PERF-MONITOR
        </h1>

        <p className="text-gray-400 mt-2">Real Time System Intelligence</p>
      </div>

      <button
        onClick={exportReport}
        className="px-4 py-2 rounded-full bg-cyan-600 hover:bg-cyan-700 transition"
      >
        Export Report
      </button>

      <div className="px-4 py-2 rounded-full border border-yellow-500 text-yellow-400">
        ● Monitoring
      </div>
    </header>
  );
}
