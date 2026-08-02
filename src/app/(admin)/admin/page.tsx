import type { Metadata } from "next";

import { ActivityPanel } from "@/components/admin/activity-panel";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { DashboardMetric } from "@/components/admin/dashboard-metric";
import { MovementList } from "@/components/admin/movement-list";
import { OccupancyOverview } from "@/components/admin/occupancy-overview";
import { PendingRequests } from "@/components/admin/pending-requests";
import { RoomStatusBoard } from "@/components/admin/room-status-board";
import { WeekOverview } from "@/components/admin/week-overview";
import { adminDashboardContent } from "@/mocks/admin-dashboard";

export const metadata: Metadata = {
  title: "Panel administrativo",
  description: "Dashboard operativo provisional de Casa Raíz.",
};

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <AdminSidebar
        brand={adminDashboardContent.brand}
        navigation={adminDashboardContent.navigation}
      />
      <div className="min-w-0">
        <AdminHeader
          content={adminDashboardContent.header}
          properties={adminDashboardContent.properties}
          selectedPropertyId={adminDashboardContent.selectedPropertyId}
        />
        <main className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <section aria-labelledby="metrics-title">
            <h2 className="sr-only" id="metrics-title">
              Indicadores del día
            </h2>
            <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4 xl:gap-4">
              {adminDashboardContent.metrics.map((metric) => (
                <DashboardMetric key={metric.label} metric={metric} />
              ))}
            </div>
          </section>

          <div className="mt-4 grid gap-4 xl:grid-cols-[0.72fr_1.28fr]">
            <OccupancyOverview content={adminDashboardContent.occupancy} />
            <PendingRequests content={adminDashboardContent.requests} />
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            <MovementList
              actionLabel={adminDashboardContent.arrivals.actionLabel}
              entries={adminDashboardContent.arrivals.entries}
              icon="arrivals"
              title={adminDashboardContent.arrivals.title}
            />
            <MovementList
              actionLabel={adminDashboardContent.departures.actionLabel}
              entries={adminDashboardContent.departures.entries}
              icon="departures"
              title={adminDashboardContent.departures.title}
            />
          </div>

          <div className="mt-4">
            <RoomStatusBoard content={adminDashboardContent.rooms} />
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[1.35fr_.65fr]">
            <WeekOverview content={adminDashboardContent.week} />
            <ActivityPanel content={adminDashboardContent.activity} />
          </div>

          <p className="mt-5 text-center text-[0.68rem] text-muted">
            {adminDashboardContent.provisionalNotice}
          </p>
        </main>
      </div>
    </div>
  );
}
