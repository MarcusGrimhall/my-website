import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ContactDock from "@/components/ContactDock";
import "./Index.css";

const Index = () => {
  return (
    <main className="index-page">
      <Navbar />
      <Hero />
      <ContactDock />
    </main>
  );
};

export default Index;
