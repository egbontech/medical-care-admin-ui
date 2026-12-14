
import { useState, type ChangeEvent } from "react";
import { Camera, Plus } from "lucide-react";

const AddDoctor = () => {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    specialty: "",
    degree: "",
    experience: "",
    appointmentFee: "",
    address: "",
    phone: "",
    about: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    // We'll connect this form to the backend later.
    console.log({ ...formData, image });
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Add Doctor
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Add a new doctor to your MedicalCare platform.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8"
      >
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900">
            Doctor Information
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Upload a profile picture and enter the doctor's details.
          </p>
        </div>

        <div className="mb-8">
          <label className="mb-3 block text-sm font-medium text-slate-700">
            Profile Picture
          </label>

          <label className="flex h-28 w-28 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-blue-500">
            {preview ? (
              <img
                src={preview}
                alt="Doctor preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <>
                <Camera size={24} className="text-slate-400" />
                <span className="mt-2 text-xs text-slate-500">
                  Upload image
                </span>
              </>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Dr. John Smith"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="doctor@example.com"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Phone Number
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 234 567 890"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Specialty
            </label>
            <select
              name="specialty"
              value={formData.specialty}
              onChange={handleChange}
              className={inputClass}
              required
            >
              <option value="">Select specialty</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Pediatrics">Pediatrics</option>
              <option value="Dermatology">Dermatology</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="General Medicine">General Medicine</option>
              <option value="Ophthalmology">Ophthalmology</option>
              <option value="Radiology">Radiology</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Medical Degree
            </label>
            <input
              name="degree"
              value={formData.degree}
              onChange={handleChange}
              placeholder="MBBS, MD, etc."
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Years of Experience
            </label>
            <input
              type="number"
              min="0"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="e.g. 8"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Appointment Fee ($)
            </label>
            <input
              type="number"
              min="0"
              name="appointmentFee"
              value={formData.appointmentFee}
              onChange={handleChange}
              placeholder="e.g. 150"
              className={inputClass}
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Address
            </label>
            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter doctor's address"
              className={inputClass}
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              About Doctor
            </label>
            <textarea
              name="about"
              value={formData.about}
              onChange={handleChange}
              placeholder="Write a short description about the doctor..."
              rows={5}
              className={`${inputClass} resize-none`}
              required
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Doctor
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddDoctor;