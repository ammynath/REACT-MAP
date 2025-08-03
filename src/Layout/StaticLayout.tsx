import Header from "../Static/Header";
import { Outlet } from "react-router-dom";
import Footer from "../Static/Footer";

const StaticLayout: React.FC = () => {
  return (
    <div>
      <Header />
      < Outlet />
      <Footer/>
    </div>
  );
};

export default StaticLayout;