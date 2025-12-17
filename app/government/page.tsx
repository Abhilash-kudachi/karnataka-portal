export default function GovernmentPage() {
  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="bg-slate-900 text-white p-12 rounded-3xl text-center">
        <h1 className="text-4xl font-bold mb-4">Government of Karnataka</h1>
        <p className="max-w-2xl mx-auto text-slate-300">
          Working towards a "Navakarnataka" through transparent governance and digital innovation.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {["Departments", "Public Data", "Directories", "Notifications"].map((item) => (
          <div key={item} className="p-6 bg-white border rounded-lg font-medium shadow-sm hover:bg-slate-50 cursor-pointer">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}