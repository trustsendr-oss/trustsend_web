import { CookieConsent } from "../components/CookieConsent";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { HomeHeader } from "../components/home-v2/HomeHeader";
import { HomeHero } from "../components/home-v2/HomeHero";
import { HomeAbout } from "../components/home-v2/HomeAbout";
import { HomeProducts } from "../components/home-v2/HomeProducts";
import { HomeTestimonials } from "../components/home-v2/HomeTestimonials";
import { HomeFaq } from "../components/home-v2/HomeFaq";
import { HomeServices } from "../components/home-v2/HomeServices";
import { HomeCta, HomeFooter } from "../components/home-v2/HomeFooter";
import "../styles/home-v2.css";

export function Home() {
  return (
    <div className="hv2 overflow-x-hidden">
      <HomeHeader />
      <main>
        <HomeHero />
        <HomeAbout />
        <HomeProducts />
        <HomeTestimonials />
        <HomeFaq />
        <HomeServices />
        <HomeCta />
      </main>
      <HomeFooter />
      <WhatsAppButton />
      <CookieConsent />
    </div>
  );
}
