export default function StorageCard({ info }) {
  return (
    <div className="rounded-3xl p-8 bg-[#0f071b] border border-green-800">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Storage</h2>

        <span className="text-green-400">SSD/HDD</span>
      </div>

      <div className="text-6xl font-black">
        {info.diskUsage}
        <span className="text-2xl text-green-400">%</span>
      </div>

      <div className="mt-8 w-full h-4 rounded-full bg-black overflow-hidden">
        <div
          className="h-full bg-green-400"
          style={{
            width: `${info.diskUsage}%`,
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Used</p>

          <p className="text-xl font-bold">{info.diskUsed} GB</p>
        </div>

        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Total</p>

          <p className="text-xl font-bold">{info.diskTotal} GB</p>
        </div>
      </div>
    </div>
  );
}
