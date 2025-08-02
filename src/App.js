import "./App.css";
import About from "./Files/About";
import Home from "./Files/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Destination from "./Files/Destination";
import Blog from "./Files/Blog";
import Layout from "./Files/Layout";
import Contact from "./Files/Contact";
import Pages from "./Files/Pages";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/destination" element={<Destination />} />
            <Route path="/page1" element={<Pages />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
