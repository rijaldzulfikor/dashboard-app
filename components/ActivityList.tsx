export default function ActivityList() {
  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold">Recent activity</h3>
        <span className="text-yellow-400 text-sm">View all</span>
      </div>

      <div className="space-y-3">
        <div className="bg-slate-800 p-3 rounded-lg shadow-md flex justify-between items-center">
          <div>
            <p className="text-sm">Projector</p>
            <p className="text-xs text-gray-400">27/03/2026</p>
          </div>
          <span className="text-green-400 text-xs">Approved</span>
        </div>

        <div className="bg-slate-800 p-3 rounded-lg shadow-md flex justify-between items-center">
          <div>
            <p className="text-sm">Projector</p>
            <p className="text-xs text-gray-400">27/03/2026</p>
          </div>
          <span className="text-yellow-400 text-xs">Pending</span>
        </div>

        <div className="bg-slate-800 p-3 rounded-lg shadow-md flex justify-between items-center">
          <div>
            <p className="text-sm">Projector</p>
            <p className="text-xs text-gray-400">27/03/2026</p>
          </div>
          <span className="text-red-400 text-xs">Decline</span>
        </div>
      </div>
    </div>
  );
}
