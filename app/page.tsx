import Navbar from "./components/Navbar";
import ProgressBar from "./components/ProgressBar";
import Forms from "./components/Forms";
import Timer from "./components/Timer";
import PasswordGenerator from "./components/PasswordGenerator";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar />
      <ProgressBar />
      <Forms />
      <Timer />
      <PasswordGenerator />
    </div>
  );
}
