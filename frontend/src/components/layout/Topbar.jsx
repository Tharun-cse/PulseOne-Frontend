import { Bell } from "lucide-react";

export default function Topbar() {
  return (
    <div className="bg-white border-b h-16 flex items-center justify-between px-8">
      <div>
        <h2 className="font-semibold">
          Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} />

        <div className="h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
          DS
        </div>
      </div>
    </div>
  );
}