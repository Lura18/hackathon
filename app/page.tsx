import Navbar from "./components/Navbar";
import ProgressBar from "./components/ProgressBar";
import Forms from "./components/Forms";
import Timer from "./components/Timer";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar />
      <ProgressBar />
      <Forms />
      <Timer />
    </div>
  );
}
