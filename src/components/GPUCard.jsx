export default function GPUCard({ info }) {
  return (
    <div className="rounded-3xl p-8 bg-[#0f071b] border border-pink-800 shadow-[0_0_40px_rgba(236,72,153,.15)]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Graphics</h2>

        <span className="text-pink-400">GPU</span>
      </div>

      <p className="text-xl font-bold text-pink-300 break-words">{info.gpu}</p>
    </div>
  );
}
