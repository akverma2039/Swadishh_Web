import Navbar from "@/app/component/Navbar";
import Footer from "@/app/component/Footer";


export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  )
}