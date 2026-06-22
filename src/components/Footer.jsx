export default function Footer({ info }) {
  return (
    <footer className="mt-10 border-t border-white/10 pt-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <p className="text-gray-500 text-sm">Framework</p>

          <p className="font-bold text-white">Electron + React + Tailwind</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">CPU Cores</p>

          <p className="font-bold text-white">{info.cores}</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Total RAM</p>

          <p className="font-bold text-white">{info.totalMemory} GB</p>
        </div>
      </div>
    </footer>
  );
}
