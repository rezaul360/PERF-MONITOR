export default function ProcessModal({ selectedProcess, onClose }) {
  if (!selectedProcess) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-[#0f071b] border border-orange-600 rounded-3xl p-8 w-[450px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-5xl mb-4">⚙️</div>

        <h2 className="text-2xl font-bold text-orange-400 mb-6">
          Process Details
        </h2>

        <div className="space-y-3">
          <p>
            <span className="text-gray-400">Name:</span> {selectedProcess.name}
          </p>

          <p>
            <span className="text-gray-400">PID:</span> {selectedProcess.pid}
          </p>

          <p>
            <span className="text-gray-400">CPU:</span>{" "}
            <span className="text-orange-400 font-bold">
              {selectedProcess.cpu}%
            </span>
          </p>

          <p>
            <span className="text-gray-400">RAM:</span>{" "}
            <span className="text-cyan-400 font-bold">
              {selectedProcess.memory} MB
            </span>
          </p>

          <p>
            <span className="text-gray-400">Status:</span>{" "}
            <span className="text-green-400 font-bold">● Running</span>
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-orange-600 hover:bg-orange-700 py-3 rounded-xl font-bold"
        >
          Close
        </button>
      </div>
    </div>
  );
}
