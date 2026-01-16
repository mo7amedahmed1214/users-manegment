import { useParams } from "react-router-dom";
import UserCard from "./_components/user-card";
import axios from "axios";
import { useEffect, useState } from "react";
import Loading from "../../components/Loading/Loading";

export default function UserDetailsPage() {
  // States
  const [user, setUser] = useState<User | null>(null);

  // Params
  let { id } = useParams();

  // Function
  async function getUserDetails() {
    try {
      const options = {
        url: `https://jsonplaceholder.typicode.com/users/${id}`,
        method: "GET",
      };
      let { data } = await axios.request(options);

      setUser(data);
    } catch (error) {
      console.log(error);
    }
  }

  // Effect
  useEffect(() => {
    getUserDetails();
  }, []);

  return user === null ? <Loading /> : <UserCard user={user} />;
}
