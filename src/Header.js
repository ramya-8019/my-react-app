
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import About from "./About";

function Header() {
  return <header>Banners</header>;
}

function Contact() {
  return <aside>Contact</aside>;
}

function Navbar() {
  return (
    <nav>
      <Link to="/about">About</Link> |{" "}
      <Link to="/home">Home</Link> |{" "}
      <Link to="/login">Login</Link> |{" "}
      <Link to="/register">Register</Link>
    </nav>
  );
}

function Footer() {
  return <footer>Footer</footer>;
}

export default function Headerassignment() {
  return (
    <BrowserRouter>
      <div>
        <Header />
        <Navbar />
        <Contact />

        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
