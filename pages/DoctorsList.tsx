
import { useState } from "react";
import { Search, Trash2, Eye } from "lucide-react";
import { doctors } from "../../components/home/TopDoctors";


const DoctorsList = () => {
  const [search, setSearch] = useState("");
  const [doctorList, setDoctorList] = useState(doctors);

  const filteredDoctors = doctorList.filter((doctor) =>
    `${doctor.name} ${doctor.specialty}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleDelete = (slug: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this doctor?"
    );

    if (confirmed) {
      setDoctorList((prev) =>
        prev.filter((doctor) => doctor.slug !== slug)
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Doctors
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage all doctors registered on your platform.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              All Doctors
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {doctorList.length} doctors registered
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctors..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Doctor</th>
                <th className="px-5 py-4 font-medium">Specialty</th>
                <th className="px-5 py-4 font-medium">Experience</th>
                <th className="px-5 py-4 font-medium">Fee</th>
                <th className="px-5 py-4 text-right font-medium">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.slug} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="h-11 w-11 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {doctor.name}
                        </p>
                       
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {doctor.specialty}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {doctor.experience}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-700">
                    ${doctor.appointmentFee.toLocaleString("en-US")}
                  </td>

                  <td className="px-5 py-4">
                    <div>
                     

                      <button
                        type="button"
                        title="Remove doctor"
                        onClick={() => handleDelete(doctor.slug)}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredDoctors.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No doctors found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorsList;