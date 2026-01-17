import { useEffect, useState } from "react";

// Types
type UserSearchProps = {
  users: UsersResponse | null;
  setNewUsers: React.Dispatch<React.SetStateAction<UsersResponse | null>>;
  cities: string[];
};

export default function UserSearch({ users, setNewUsers, cities }: UserSearchProps) {
  // States
  const [searchName, setSearchName] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

// Effect
  useEffect(() => {
    if (!users) return;

    let filtered = users;

    // Search By Name
    if (searchName) {
      filtered = filtered.filter((user) =>
        user.name.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    // Search By Email
    if (searchEmail) {
      filtered = filtered.filter((user) =>
        user.email.toLowerCase().includes(searchEmail.toLowerCase())
      );
    }

    // Filter By City
    if (selectedCity) {
      filtered = filtered.filter((user) => user.address.city === selectedCity);
    }

    // Update Stete
    setNewUsers(filtered);
  }, [searchName, searchEmail, selectedCity, users, setNewUsers]);

  return (
    <div className="w-full py-3 flex flex-col md:flex-row justify-between items-center gap-5">
      {/* Filter */}
      <select
        onChange={(e) => setSelectedCity(e.target.value)}
        className="py-3 px-2 rounded-md focus:outline-none border-2 border-[#fbebea] border-opacity-40 focus:border-[#fbebea] focus:shadow-lg w-full md:w-1/3"
      >
        <option value="">All Cities</option>
        {cities.map((city, index) => (
          <option key={index} value={city}>
            {city}
          </option>
        ))}
      </select>

      {/* Search by Name */}
      <input
        type="text"
        onChange={(e) => setSearchName(e.target.value)}
        className="py-3 px-2 rounded-md focus:outline-none border-2 border-[#fbebea] border-opacity-40 focus:border-[#fbebea] focus:caret-[#bf3930] focus:shadow-lg w-full md:w-1/3"
        placeholder="Search By Name..."
      />

      {/* Search By Email */}
      <input
        type="text"
        onChange={(e) => setSearchEmail(e.target.value)}
        className="py-3 px-2 rounded-md focus:outline-none border-2 border-[#fbebea] border-opacity-40 focus:border-[#fbebea] focus:caret-[#bf3930] focus:shadow-lg w-full md:w-1/3"
        placeholder="Search By Email..."
      />
    </div>
  );
}
