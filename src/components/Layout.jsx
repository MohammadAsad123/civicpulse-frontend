import Navbar from "./NavBar";
import Footer from "./Footer";

function Layout({ children }) {

  return (

    <div>

      <Navbar />

      <div style={{padding:"20px"}}>
        {children}
      </div>

      <Footer />

    </div>

  );

}

export default Layout;