type UserCardProps = {
  user: User | null;
};

export default function UserCard({ user }: UserCardProps) {
  return (
    <section className="bg-zinc-50 w-3/4 shadow-lg space-y-8 p-2 mx-auto rounded-lg overflow-hidden ">
      {/* header */}
      <h2 className="text-xl md:text-4xl font-bold text-center ">
        Information Of : {user?.name.split(" ")[0]}
      </h2>

      {/* info */}
      <section className=" w-full rounded-4xl mx-auto space-y-5">
        {/* Email &name */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 w-full p-2">
          {/* Name */}
          <h2 className="text-lg md:text-2xl text-start w-full md:w-1/2 font-semibold">
            Name : <span className="text-base md:text-lg text-zinc-500">{user?.name}</span>
          </h2>

          {/* Email */}
          <h3 className="text-lg md:text-2xl text-start w-full md:w-1/2 font-semibold">
            Email : <span className="text-base md:text-lg text-zinc-500">{user?.email}</span>
          </h3>
        </div>

{/* UserMame &phone */}
        <div className="flex flex-col md:flex-row items-center justify-between  gap-6 w-full p-2">
          {/* UserMame */}
          <h2 className="text-lg md:text-2xl text-start w-full md:w-1/2  font-semibold">
            User : <span className="text-base md:text-lg text-zinc-500">{user?.username}</span>
          </h2>

          {/* Phone */}
          <h3 className="text-lg md:text-2xl text-start w-full md:w-1/2 font-semibold">
            Phone : <span className="text-base md:text-lg text-zinc-500">{user?.phone}</span>
          </h3>
        </div>

        {/* Address */}
        <div className="flex items-baseline  gap-6 w-full p-2">
          <h2 className="text-lg md:text-2xl text-start w-24 md:w-30 font-semibold">Address: </h2>
          <div className="w-1/2 flex flex-col items-start justify-between gap-6  p-2">
            <h2 className="text-base md:text-xl font-semibold">
              Street : <span className="text-base md:text-lg text-zinc-500">{user?.address.street}</span>
            </h2>
            <h3 className="text-base md:text-xl font-semibold">
              City : <span className="text-base md:text-lg text-zinc-500">{user?.address.city}</span>
            </h3>
          </div>
        </div>

        {/* Company */}
        <div className="flex w-full items-baseline  gap-6 p-2">
          <h2 className="text-lg md:text-2xl w-24 md:w-30 text-start font-semibold">Company : </h2>
          <div className="flex   w-1/2 flex-col items-start  gap-6 p-2">
            <h2 className="text-base md:text-xl  font-semibold">
              Name : <span className="text-base md:text-lg text-zinc-500">{user?.company.name}</span>
            </h2>
            <h3 className="text-base md:text-xl  font-semibold">
              catchPhrase :{" "}
              <span className="text-base md:text-lg text-zinc-500">{user?.company.catchPhrase}</span>
            </h3>
            <h3 className="text-base md:text-xl  font-semibold">
              bs : <span className="text-base md:text-lg text-zinc-500">{user?.company.bs}</span>
            </h3>
          </div>
        </div>
      </section>
    </section>
  );
}
