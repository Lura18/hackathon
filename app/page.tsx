import Navbar from "./components/Navbar";
import ProgressBar from "./components/ProgressBar";
import Forms from "./components/Forms";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar />
      <ProgressBar />
      <Forms />
    </div>
  );
}
