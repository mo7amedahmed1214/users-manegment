import { Link } from "react-router-dom";
import Loading from "../../../components/Loading/Loading";

// Types
type UsersTableProps = {
  newUsers: UsersResponse | null;
};

export default function UsersTable({ newUsers }: UsersTableProps) {
  return newUsers === null ? (
    <Loading />
  ) : (
    <section className="overflow-x-auto">
      <table className="rounded-10 w-2xl md:w-full md:overflow-hidden">
      {/* Head */}
      <thead>
        <tr className="border-b border-black/10 bg-zinc-50 px-5 flex justify-start items-center gap-2.5 min-h-10 text-sm text-zinc-900">
          {/* Col 1 */}
          <th className="w-1/4 flex font-medium justify-start">Name</th>

          {/* Col 2 */}
          <th className="w-1/4 font-medium flex justify-start">Email</th>

          {/* Col 3 */}
          <th className="w-1/4 flex font-medium justify-start">Company Name</th>

          {/* Col 4 */}
          <th className="w-1/4 font-medium flex justify-start">City</th>
        </tr>
      </thead>

      {/* Body */}
      <tbody>
        {newUsers.map((user) => (
          <Link
            to={`/user/${user.id}`}
            key={user.id}
            className="font-semibold text-sm text-zinc-800 border-black/10 hover:bg-[#fbebea] border-y-2  transition-colors duration-200 px-5 flex justify-start items-center gap-2.5 min-h-16"
          >
            {/* Col 1 */}
            <td className="w-1/4 flex justify-start capitalize">{user.name}</td>

            {/* Col 2 */}
            <td className="w-1/4 flex font-normal justify-start ">{user.email}</td>

            {/* Col3 */}
            <td className="w-1/4 flex font-normal justify-start ">{user.company.name}</td>

            {/* Col4*/}
            <td className="w-1/4 flex font-normal justify-start">{user.address.city}</td>
          </Link>
        ))}
      </tbody>
    </table>
    </section>
  );
}
