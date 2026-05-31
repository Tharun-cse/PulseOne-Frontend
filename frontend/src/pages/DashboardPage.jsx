import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-3xl font-bold">
          Welcome Back, Doctor
        </h1>

        <div className="grid md:grid-cols-4 gap-6 mt-8">
          <StatCard title="Today's Consultations" value="18" />
          <StatCard title="Pending Notes" value="3" />
          <StatCard title="Completed Notes" value="15" />
          <StatCard title="Hours Saved" value="4.2" />
        </div>
      </div>
    </DashboardLayout>
  );
}