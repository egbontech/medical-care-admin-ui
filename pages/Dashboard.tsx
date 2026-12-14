import {
  Users,
  UserRound,
  CalendarDays,
  DollarSign,
} from "lucide-react";

const stats = [
  {
    title: "Total Doctors",
    value: "24",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Total Patients",
    value: "320",
    icon: UserRound,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Appointments",
    value: "156",
    icon: CalendarDays,
    color: "bg-purple-50 text-purple-600",
  },
 
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Welcome back! Here's an overview of your platform.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

   
    </div>
  );
};

export default Dashboard;