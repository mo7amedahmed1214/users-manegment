import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import HomePage from "./app/home-page/page";
import UserDetailsPage from "./app/user-details/page";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/user/:id",
      element: <UserDetailsPage />,
    },
  ]);

  return (
    <main className="bg-zinc-50 min-h-screen w-full">
      <RouterProvider router={router} />
    </main>
  );
}

export default App;
