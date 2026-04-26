import { useGetTaskKPIsQuery } from "@/api/tasks"

import { TaskList } from "./task-list"

const DashboardPage = () => {
  const { data: kpis, isLoading, isError } = useGetTaskKPIsQuery()

  if (isLoading) {
    return (
      <div className="animate-pulse p-8 text-center text-muted-foreground">
        Loading Analytics...
      </div>
    )
  }

  if (isError || !kpis) {
    return (
      <div className="p-8 text-center text-red-500">
        Failed to load analytics data.
      </div>
    )
  }

  const statCards = [
    { title: "Total Tasks", value: kpis.totalTasks, color: "text-blue-500" },
    {
      title: "Completion Rate",
      value: `${kpis.completionRate}%`,
      color: "text-primary",
    },
    { title: "Completed", value: kpis.completedTasks, color: "text-green-500" },
    {
      title: "Incomplete",
      value: kpis.incompleteTasks,
      color: "text-yellow-500",
    },
    {
      title: "Canceled",
      value: kpis.canceledTasks,
      color: "text-muted-foreground",
    },
    { title: "Overdue", value: kpis.overdueTasks, color: "text-red-500" },
    {
      title: "Completed On Time",
      value: kpis.completedOnTime,
      color: "text-green-600",
    },
    {
      title: "Completed Late",
      value: kpis.completedLate,
      color: "text-orange-500",
    },
  ]

  return (
    <div className="mx-auto max-w-6xl p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard Analytics
        </h1>
        <p className="text-muted-foreground">
          Overview of your task performance and KPIs.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 rounded-xl border bg-card p-6 text-card-foreground shadow-sm"
          >
            <h3 className="text-xs font-medium tracking-tight text-muted-foreground uppercase">
              {stat.title}
            </h3>
            <div className={`text-4xl font-bold ${stat.color}`}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold">
            Task Status Distribution
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Completed</span>
              <span className="text-sm text-muted-foreground">
                {kpis.completedTasks}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div
                className="h-2 rounded-full bg-green-500 transition-all duration-1000"
                style={{
                  width: `${(kpis.completedTasks / Math.max(kpis.totalTasks, 1)) * 100}%`,
                }}
              ></div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium">Incomplete</span>
              <span className="text-sm text-muted-foreground">
                {kpis.incompleteTasks}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div
                className="h-2 rounded-full bg-yellow-500 transition-all duration-1000"
                style={{
                  width: `${(kpis.incompleteTasks / Math.max(kpis.totalTasks, 1)) * 100}%`,
                }}
              ></div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium">Canceled</span>
              <span className="text-sm text-muted-foreground">
                {kpis.canceledTasks}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div
                className="h-2 rounded-full bg-muted-foreground transition-all duration-1000"
                style={{
                  width: `${(kpis.canceledTasks / Math.max(kpis.totalTasks, 1)) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold">Completion Health</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Completed On Time</span>
              <span className="text-sm text-muted-foreground">
                {kpis.completedOnTime}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div
                className="h-2 rounded-full bg-green-600 transition-all duration-1000"
                style={{
                  width: `${(kpis.completedOnTime / Math.max(kpis.completedTasks, 1)) * 100}%`,
                }}
              ></div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium">Completed Late</span>
              <span className="text-sm text-muted-foreground">
                {kpis.completedLate}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-secondary">
              <div
                className="h-2 rounded-full bg-orange-500 transition-all duration-1000"
                style={{
                  width: `${(kpis.completedLate / Math.max(kpis.completedTasks, 1)) * 100}%`,
                }}
              ></div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium text-red-500">
                Currently Overdue
              </span>
              <span className="text-sm text-red-500">{kpis.overdueTasks}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-red-500/20">
              <div
                className="h-2 rounded-full bg-red-500 transition-all duration-1000"
                style={{
                  width: `${(kpis.overdueTasks / Math.max(kpis.incompleteTasks, 1)) * 100}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <TaskList />
    </div>
  )
}

export default DashboardPage
