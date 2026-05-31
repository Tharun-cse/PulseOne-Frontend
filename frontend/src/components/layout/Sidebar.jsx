import {
  LayoutDashboard,
  Users,
  FileText,
  Stethoscope,
  BarChart3
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Patients",
    icon: Users,
  },
  {
    name: "Consultations",
    icon: Stethoscope,
  },
  {
    name: "Notes",
    icon: FileText,
  },
  {
    name: "Analytics",
    icon: BarChart3,
  },
];

export default function Sidebar() {
  return (
    <div className="w-64 border-r bg-white min-h-screen p-6">
      <h1 className="text-2xl font-bold text-blue-600">
        PulseOne AI
      </h1>

      <div className="mt-10 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-100"
          >
            <item.icon size={18} />
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}