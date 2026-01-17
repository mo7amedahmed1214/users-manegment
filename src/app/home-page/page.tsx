import axios from "axios";
import UsersTable from "./_components/users-table";
import UserSearch from "./_components/uesrs-search";
import Loading from "../../components/Loading/Loading";
import { useEffect, useState } from "react";

export default function HomePage() {
  // States
  const [users, setUsers] = useState<UsersResponse | null>(null);
  const [newUsers, setNewUsers] = useState<UsersResponse | null>(null);

  // Fetch Data
  async function getData() {
    try {
      const options = {
        url: `https://jsonplaceholder.typicode.com/users`,
        method: "GET",
      };
      const { data } = await axios.request<UsersResponse>(options);

      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  }

  // Varibles
  const cities = [...new Set(users?.map((user) => user.address.city))];

  // Get data
  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    users ? setNewUsers(users) : null;
  }, [users]);

  return newUsers === null ? (
    <Loading />
  ) : (
    <section className="ps-4 pe-5 pt-5 w-full overflow-hidden ">
      <section className="bg-white rounded-2xl w-full p-6 flex flex-col gap-6">
        {/* Search */}
        <UserSearch users={users} setNewUsers={setNewUsers} cities={cities} />

        {/* Table Of data  & handel if No data matches*/}
        {newUsers.length === 0 ? (
          <div className="py-7 px-4 bg-slate-100 rounded-2xl flex justify-center items-center gap-4 ">
            <p className="text-center">
              Oops! No results match your search Try changing the filters or searching for something
              else.
            </p>
          </div>
        ) : (
          <UsersTable newUsers={newUsers} />
        )}
      </section>
    </section>
  );
}
