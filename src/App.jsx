import { useEffect, useState } from "react";
import CpuCard from "./components/CpuCard";
import MemoryCard from "./components/MemoryCard";
import StorageCard from "./components/StorageCard";
import GPUCard from "./components/GPUCard";
import NetworkCard from "./components/NetworkCard";
import ProcessCard from "./components/ProcessCard";
import ProcessModal from "./components/ProcessModal";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

{
  /* States */
}
export default function App() {
  const [info, setInfo] = useState(null);
  const [processes, setProcesses] = useState([]);
  const [cpuHistory, setCpuHistory] = useState([]);
  const [ramHistory, setRamHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("cpu");
  const [selectedProcess, setSelectedProcess] = useState(null);
  const [showToast, setShowToast] = useState(false);

  {
    /* Helpers */
  }

  function formatUptime(seconds) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);

    if (days > 0) {
      return `${days}d ${hours}h ${mins}m`;
    }

    return `${hours}h ${mins}m`;
  }

  {
    /* Export Report */
  }

  const exportReport = async () => {
    const success = await window.electron.exportReport({
      generatedAt: new Date().toLocaleString(),

      cpu: info.cpuName,
      cpuUsage: info.cpuUsage,

      memoryUsage: info.memoryUsage,
      totalMemory: info.totalMemory,

      gpu: info.gpu,

      diskUsage: info.diskUsage,

      uptime: info.uptime,
    });

    if (success) {
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    }
  };

  {
    /* Process Filtering */
  }

  const filteredProcesses = processes
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "cpu") {
        return Number(b.cpu) - Number(a.cpu);
      }

      return Number(b.memory) - Number(a.memory);
    });

  {
    /* useEffect*/
  }

  useEffect(() => {
    const loadData = async () => {
      const data = await window.electron.getSystemInfo();

      setInfo(data);

      setCpuHistory((prev) => {
        const updated = [...prev, { value: Number(data.cpuUsage) }];

        return updated.slice(-20);
      });

      setRamHistory((prev) => {
        const updated = [...prev, { value: Number(data.memoryUsage) }];

        return updated.slice(-20);
      });
    };

    const loadProcesses = async () => {
      const data = await window.electron.getProcesses();

      setProcesses(data);
    };

    loadData();
    loadProcesses();

    const timer = setInterval(() => {
      loadData();
      loadProcesses();
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  {
    /* Loading Screen*/
  }

  if (!info) {
    return (
      <div className="h-screen bg-[#06010f] flex items-center justify-center text-white text-xl">
        PERF-MONITOR Loading...
      </div>
    );
  }

  {
    /* Final JSX */
  }

  return (
    <div className="min-h-screen bg-[#06010f] text-white p-6">
      {/* Header */}
      <Header exportReport={exportReport} />

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start auto-rows-min">
        {/* CPU */}
        <CpuCard
          info={info}
          cpuHistory={cpuHistory}
          formatUptime={formatUptime}
        />

        {/* GPU */}
        <GPUCard info={info} />

        {/* RAM */}
        <MemoryCard info={info} ramHistory={ramHistory} />
        {/* Storage */}
        <StorageCard info={info} />

        {/* Top Processes */}
        <ProcessCard
          processes={processes}
          filteredProcesses={filteredProcesses}
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          setSelectedProcess={setSelectedProcess}
        />

        {/* Network */}
        <NetworkCard info={info} />
      </div>

      {/* Footer */}
      <Footer info={info} />

      {showToast && (
        <Toast show={showToast} message="✅ Report Exported Successfully" />
      )}

      {selectedProcess && (
        <ProcessModal
          selectedProcess={selectedProcess}
          onClose={() => setSelectedProcess(null)}
        />
      )}
    </div>
  );
}
