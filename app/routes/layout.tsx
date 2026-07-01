import { Outlet } from "react-router";
import Footer from "~/shared/components/Footer";
import Navbar from "~/shared/components/Navbar";

export default function DefaultLayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}
