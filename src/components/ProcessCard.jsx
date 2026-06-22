export default function ProcessCard({
  processes,
  filteredProcesses,
  search,
  setSearch,
  sortBy,
  setSortBy,
  setSelectedProcess,
}) {
  return (
    <div className="rounded-3xl p-5 bg-[#0f071b] border border-orange-800 shadow-[0_0_40px_rgba(249,115,22,.15)]">
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Top Processes</h2>

          <span className="text-orange-400">LIVE</span>
        </div>

        <input
          type="text"
          placeholder="Search process..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-black/40 border border-orange-900 rounded-xl px-4 py-2 outline-none"
        />

        <div className="flex justify-between items-center">
          <p className="text-gray-400 text-sm">
            Total Processes: {processes.length}
          </p>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-black/40 border border-orange-900 rounded-xl px-3 py-2"
          >
            <option value="cpu">CPU Usage</option>
            <option value="memory">RAM Usage</option>
          </select>
        </div>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto">
        {filteredProcesses.map((process, index) => (
          <div
            key={index}
            onClick={() => setSelectedProcess(process)}
            className="cursor-pointer bg-black/30 hover:bg-black/50 transition rounded-xl p-3 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold text-white truncate max-w-[180px]">
                {process.name}
              </p>

              <p className="text-xs text-gray-400">RAM: {process.memory} MB</p>
            </div>

            <div className="text-right">
              <p className="text-orange-400 font-bold">{process.cpu}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
