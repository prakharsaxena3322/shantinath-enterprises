import Welcome from "@/app/Components/Welcome";
import Navbar from "@/app/Components/Navbar";
import AboutUs from "@/app/Components/AboutUs";


export default function Home() {
  return (
    <>
      <Navbar />
      <Welcome />
      <AboutUs />
    </>
  );
}
