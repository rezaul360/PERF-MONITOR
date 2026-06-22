import { ResponsiveContainer, LineChart, Line } from "recharts";

export default function MemoryCard({ info, ramHistory }) {
  return (
    <div className="rounded-3xl p-8 bg-[#0f071b] border border-cyan-800 shadow-[0_0_40px_rgba(34,211,238,.15)]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Memory</h2>

        <span className="text-cyan-400">ACTIVE</span>
      </div>

      <div className="text-7xl font-black">
        {info.memoryUsage}
        <span className="text-3xl text-cyan-400">%</span>
      </div>

      <div className="mt-8 w-full h-4 rounded-full bg-black overflow-hidden">
        <div
          className="h-full bg-cyan-400"
          style={{
            width: `${info.memoryUsage}%`,
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Used RAM</p>

          <p className="text-xl font-bold">{info.usedMemory} GB</p>
        </div>

        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Free RAM</p>

          <p className="text-xl font-bold">{info.freeMemory} GB</p>
        </div>

        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Total RAM</p>

          <p className="text-xl font-bold">{info.totalMemory} GB</p>
        </div>

        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Status</p>

          <p className="text-xl font-bold text-green-400">Healthy</p>
        </div>
      </div>

      <div className="mt-8 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={ramHistory}>
            <Line
              type="monotone"
              dataKey="value"
              stroke="#22d3ee"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
