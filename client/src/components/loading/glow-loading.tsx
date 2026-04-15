export default function GlowLoading() {
  return (
    <div className="flex items-center justify-center w-full h-full py-12">
      <div className="relative">
        <div className="w-10 h-10 rounded-full bg-blue-500 animate-ping absolute opacity-75"></div>
        <div className="w-10 h-10 rounded-full bg-blue-600 relative"></div>
      </div>
    </div>
  );
}
