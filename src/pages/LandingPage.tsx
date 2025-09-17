import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import CardSection from "../components/CardSection";
import QuestionsSection from "../components/QuestionsSection";
import Footer from "../components/Footer";
import { useState } from "react";

const LandingPage = () => {
      const [searchValue, setSearchValue] = useState("");

    return (
        <div className="flex flex-col min-w-screen min-h-screen overflow-x-hidden">
            <Navbar />
            
      <HeroSection searchValue={searchValue} setSearchValue={setSearchValue} />

 {searchValue ? (
        <QuestionsSection searchValue={searchValue} />
      ) : (
        <>
          <CardSection />
          <QuestionsSection searchValue={searchValue} />
        </>
      )}
            <Footer />

        </div>
    )
}

export default LandingPage;
