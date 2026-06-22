export default function NetworkCard({ info }) {
  return (
    <div className="rounded-3xl p-8 bg-[#0f071b] border border-blue-800 shadow-[0_0_40px_rgba(59,130,246,.15)]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Network</h2>

        <span className="text-blue-400">LIVE</span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Download</p>

          <p className="text-xl font-bold text-green-400">
            {info.downloadSpeed} KB/s
          </p>
        </div>

        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Upload</p>

          <p className="text-xl font-bold text-cyan-400">
            {info.uploadSpeed} KB/s
          </p>
        </div>
      </div>

      <div className="mt-4 bg-black/30 rounded-xl p-4">
        <p className="text-gray-400 text-sm">IP Address</p>

        <p className="text-lg font-bold">{info.ipAddress}</p>
      </div>

      <div className="mt-4 bg-black/30 rounded-xl p-4">
        <p className="text-gray-400 text-sm">Adapter</p>

        <p className="text-lg font-bold">{info.networkAdapter}</p>
      </div>
    </div>
  );
}
