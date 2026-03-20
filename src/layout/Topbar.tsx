export default function Topbar() {
  return (
    <header className="sticky top-0 z-99999 h-16 bg-white shadow-sm flex items-center justify-end px-6">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-gray-700">
          Akhilesh
        </span>
        <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
          A
        </div>
      </div>
    </header>
  );
}