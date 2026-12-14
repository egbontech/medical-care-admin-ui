
import { Search, CalendarDays, Eye } from "lucide-react";

const appointments = [
  {
    id: 1,
    patient: "John Smith",
    email: "john@example.com",
    doctor: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    image: "/images/doctor-1.png",
    date: "Dec 10, 2026",
    time: "09:00 AM",
    fee: 150,
    status: "Confirmed",
  },
  {
    id: 2,
    patient: "Emily Davis",
    email: "emily@example.com",
    doctor: "Dr. Michael Chen",
    specialty: "Neurologist",
    image: "/images/doctor-2.png",
    date: "Dec 11, 2026",
    time: "11:30 AM",
    fee: 180,
    status: "Pending",
  },
  {
    id: 3,
    patient: "Robert Wilson",
    email: "robert@example.com",
    doctor: "Dr. Emily Williams",
    specialty: "Pediatrician",
    image: "/images/doctor-3.png",
    date: "Dec 12, 2026",
    time: "02:00 PM",
    fee: 200,
    status: "Completed",
  },
  {
    id: 4,
    patient: "Sophia Brown",
    email: "sophia@example.com",
    doctor: "Dr. James Anderson",
    specialty: "Dermatologist",
    image: "/images/doctor-4.png",
    date: "Dec 13, 2026",
    time: "10:00 AM",
    fee: 170,
    status: "Cancelled",
  },
  {
    id: 5,
    patient: "Daniel Taylor",
    email: "daniel@example.com",
    doctor: "Dr. Olivia Martinez",
    specialty: "Orthopedic Surgeon",
    image: "/images/doctor-5.png",
    date: "Dec 14, 2026",
    time: "01:30 PM",
    fee: 130,
    status: "Confirmed",
  },
];

const getStatusStyle = (status: string) => {
  switch (status) {
    case "Confirmed":
      return "bg-green-50 text-green-700";
    case "Pending":
      return "bg-yellow-50 text-yellow-700";
    case "Completed":
      return "bg-blue-50 text-blue-700";
    case "Cancelled":
      return "bg-red-50 text-red-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
};

const Appointments = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Appointments
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage and monitor all patient appointments.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Appointments",
            value: 5,
            color: "text-blue-600 bg-blue-50",
          },
          {
            label: "Confirmed",
            value: 2,
            color: "text-green-600 bg-green-50",
          },
          {
            label: "Pending",
            value: 1,
            color: "text-yellow-600 bg-yellow-50",
          },
          {
            label: "Cancelled",
            value: 1,
            color: "text-red-600 bg-red-50",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {item.value}
            </p>
            <span
              className={`mt-3 inline-flex rounded-md px-2 py-1 text-xs font-medium ${item.color}`}
            >
              Overview
            </span>
          </div>
        ))}
      </div>

      {/* Appointments Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              All Appointments
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {appointments.length} appointments found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search appointments..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-56"
              />
            </div>

            <select
              defaultValue="All"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Patient</th>
                <th className="px-5 py-4 font-medium">Doctor</th>
                <th className="px-5 py-4 font-medium">Date & Time</th>
                <th className="px-5 py-4 font-medium">Fee</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {appointments.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900">
                      {appointment.patient}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {appointment.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={appointment.image}
                        alt={appointment.doctor}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {appointment.doctor}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {appointment.specialty}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <CalendarDays size={15} className="text-slate-400" />
                      {appointment.date}
                    </div>
                    <p className="mt-1 pl-6 text-xs text-slate-500">
                      {appointment.time}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-700">
                    ${appointment.fee.toLocaleString("en-US")}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(appointment.status)}`}
                    >
                      {appointment.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        title="View appointment"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Appointments;