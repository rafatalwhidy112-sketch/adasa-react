import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
  return (
    <>
      
      <Navbar/>

      <main className="flex-grow pt-20">
        <Outlet/>
      </main>

      <Footer/>

    </>
  )
}