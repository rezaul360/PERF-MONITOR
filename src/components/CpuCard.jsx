import { ResponsiveContainer, LineChart, Line } from "recharts";

export default function CpuCard({ info, cpuHistory, formatUptime }) {
  return (
    <div className="rounded-3xl p-8 bg-[#0f071b] border border-purple-800 shadow-[0_0_40px_rgba(168,85,247,.15)]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Processor</h2>

          <p className="text-gray-400 text-sm mt-2">{info.cpuName}</p>
        </div>

        <span className="text-pink-400">LIVE</span>
      </div>

      <div className="text-7xl font-black">
        {info.cpuUsage}
        <span className="text-3xl text-pink-400">%</span>
      </div>

      <div className="mt-8 w-full h-4 rounded-full bg-black overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-pink-500 to-purple-500"
          style={{
            width: `${info.cpuUsage}%`,
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Temperature</p>

          <p className="text-xl font-bold">{info.temperature}</p>
        </div>

        <div className="bg-black/30 rounded-xl p-4">
          <p className="text-gray-400 text-sm">Cores</p>

          <p className="text-xl font-bold">{info.cores}</p>
        </div>
      </div>

      <div className="mt-8 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={cpuHistory}>
            <Line
              type="monotone"
              dataKey="value"
              stroke="#ec4899"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-black/30 rounded-xl p-4 mt-4">
        <p className="text-gray-400 text-sm">System Uptime</p>

        <p className="text-xl font-bold">{formatUptime(info.uptime)}</p>
      </div>
    </div>
  );
}
