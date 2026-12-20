
"use client";

import { useEffect, useState } from "react";

export type CheckoutData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  governorate: string;
  city: string;
  address: string;
};

const GOVERNORATES = [
  { name: "Monufia", value: "monufia" },
  { name: "Cairo", value: "cairo" },
  { name: "Giza", value: "giza" },

  { name: "Sharqia", value: "sharqia" },
  { name: "Gharbia", value: "gharbia" },
  { name: "Dakahlia", value: "dakahlia" },
  { name: "Qalyubia", value: "qalyubia" },
  { name: "Kafr El Sheikh", value: "kafr_elsheikh" },
  { name: "Beheira", value: "beheira" },
  { name: "Damietta", value: "damietta" },
  { name: "Port Said", value: "port_said" },
  { name: "Ismailia", value: "ismailia" },
  { name: "Suez", value: "suez" },
  { name: "Alexandria", value: "alexandria" },

  { name: "Fayoum", value: "fayoum" },
  { name: "Beni Suef", value: "beni_suef" },
  { name: "Minya", value: "minya" },
  { name: "Assiut", value: "assiut" },
  { name: "Sohag", value: "sohag" },
  { name: "Qena", value: "qena" },
  { name: "Luxor", value: "luxor" },
  { name: "Aswan", value: "aswan" },

  { name: "North Sinai", value: "north_sinai" },
  { name: "South Sinai", value: "south_sinai" },
  { name: "Red Sea", value: "red_sea" },
  { name: "Matrouh", value: "matrouh" },
  { name: "New Valley", value: "new_valley" },
];

export default function CheckoutForm() {
  const [formData, setFormData] = useState<CheckoutData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "Egypt",
    governorate: "",
    city: "",
    address: "",
  });

  useEffect(() => {
    const savedData = localStorage.getItem("checkoutData");

    if (savedData) {
      try {
        setFormData({
          ...JSON.parse(savedData),
          governorate: JSON.parse(savedData).governorate || "",
        });
      } catch {
        localStorage.removeItem("checkoutData");
      }
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value,
    };

    setFormData(updatedData);

    localStorage.setItem(
      "checkoutData",
      JSON.stringify(updatedData)
    );
    window.dispatchEvent(new Event("checkoutDataUpdated"));
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <h2 className="text-3xl font-semibold text-[#8B1E1E]">
        Contact Information
      </h2>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <input
          required
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="First Name"
          className="rounded-lg border p-4 outline-none focus:border-[#8B1E1E]"
        />

        <input
          required
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Last Name"
          className="rounded-lg border p-4 outline-none focus:border-[#8B1E1E]"
        />
      </div>

      <input
        required
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
        className="mt-6 w-full rounded-lg border p-4 outline-none focus:border-[#8B1E1E]"
      />

      <input
        required
        name="phone"
        type="tel"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Phone"
        className="mt-6 w-full rounded-lg border p-4 outline-none focus:border-[#8B1E1E]"
      />

      <h2 className="mt-12 mb-8 text-3xl font-semibold text-[#8B1E1E]">
        Shipping Address
      </h2>

      <input
        required
        name="country"
        value={formData.country}
        onChange={handleChange}
        placeholder="Country"
        className="mb-6 w-full rounded-lg border p-4 outline-none focus:border-[#8B1E1E]"
      />

      <select
        required
        name="governorate"
        value={formData.governorate}
        onChange={handleChange}
        className="mb-6 w-full rounded-lg border bg-white p-4 outline-none focus:border-[#8B1E1E]"
      >
        <option value="">Select Governorate</option>

        {GOVERNORATES.map((governorate) => (
          <option
            key={governorate.value}
            value={governorate.value}
          >
            {governorate.name}
          </option>
        ))}
      </select>

      <input
        required
        name="city"
        value={formData.city}
        onChange={handleChange}
        placeholder="City"
        className="mb-6 w-full rounded-lg border p-4 outline-none focus:border-[#8B1E1E]"
      />

      <input
        required
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Address"
        className="mb-6 w-full rounded-lg border p-4 outline-none focus:border-[#8B1E1E]"
      />
    </form>
  );
}
