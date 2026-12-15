import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SpaMenu from "@/components/SpaMenu";
import Specials from "@/components/Specials";
import Rooms from "@/components/Rooms";
import Reviews from "@/components/Reviews";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import FooterHeight from "@/components/FooterHeight";
import MotionProvider from "@/components/MotionProvider";
import Smooth from "@/components/Smooth";
import Intro from "@/components/Intro";

export default function Home() {
  return (
    <MotionProvider>
      <Intro />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <SpaMenu />
        <Specials />
        <Rooms />
        <Reviews />
        <Booking />
      </main>
      <Footer />
      <Smooth />
      <Motion />
      <FooterHeight />
    </MotionProvider>
  );
}
