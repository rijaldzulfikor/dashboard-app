import DashboardHeader from "@/components/DashboardHeader";
import StatsSection from "@/components/StatsSection";
import ActivityList from "@/components/ActivityList";
import BottomNav from "@/components/BottomNav";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#0f172a] flex justify-center">
      <div className="w-full max-w-sm p-4 text-white pb-24">
        <DashboardHeader />
        <StatsSection />
        <ActivityList />

        <BottomNav />
      </div>
    </main>
  );
}
