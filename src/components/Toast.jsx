export default function Toast({ show, message }) {
  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-green-600/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl font-bold">
        {message}
      </div>
    </div>
  );
}
