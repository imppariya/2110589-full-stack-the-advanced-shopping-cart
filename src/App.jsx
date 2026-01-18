import ProductCard from "./components/ProductCard";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProductCard />} />
    </Routes>
  );
}

export default App;
