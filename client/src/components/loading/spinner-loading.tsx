export default function SpinnerLoading() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full py-10">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-blue-700 text-sm font-medium">
        در حال بارگذاری...
      </p>
    </div>
  );
}
