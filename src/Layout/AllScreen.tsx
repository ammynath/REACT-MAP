import { Route, Routes } from "react-router-dom";
import StaticLayout from "../Layout/StaticLayout";
import Cart from "../pages/Cart";
import ProductsSection from "../Component/ProductSection";

const AllScreen: React.FC = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<StaticLayout />}>
          <Route index element={<ProductsSection />}></Route>
          {/* <Route path="/shop" element={<Shop />}></Route> */}
        </Route>

        <Route path="/cart" element={<Cart />}></Route>
      </Routes>
    </div>
  );
};

export default AllScreen;