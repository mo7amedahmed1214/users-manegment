import { FaSpinner } from "react-icons/fa";

export default function Loading() {
  return (
    <>
      <div className="w-full h-screen bg-slate-300 bg-opacity-35  flex items-center justify-center">
        <FaSpinner className="text-5xl text-[#741C21] animate-spin" />
      </div>
    </>
  );
}
