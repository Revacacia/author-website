import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Discover from "./components/Discover";
import About from "./components/About";
import Contents from "./components/Contents";
import Praise from "./components/Praise";
import Buy from "./components/Buy";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <Discover />
        <About />
        <Contents />
        <Praise />
        <Buy />
      </main>
      <Footer />
    </div>
  );
}
