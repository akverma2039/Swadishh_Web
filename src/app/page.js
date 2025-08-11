import Navbar from "./component/navbar";
import WebBanner from "./component/webbanner";
import MenuCardGallery from "./component/MenuCardGallery";
import SwadishhFeatures from "./component/SwadishhFeatures";
import HealthHygieneSection from "./component/HealthHygieneSection";
import DownloadApp from "./component/DownloadApp";
import Footer from "./component/Footer";


export default function Home() {
  return (
    <>
      <Navbar />
      <WebBanner
        imageUrl="https://res.cloudinary.com/dms5iulca/image/upload/v1754896075/Swadishh_Web_Hero_Page_2_m8jwoq.png"
        alt="Delicious homemade food banner"
      />
      <MenuCardGallery />
      <SwadishhFeatures />
      <HealthHygieneSection />
      <DownloadApp
        googlePlayImg="https://res.cloudinary.com/dms5iulca/image/upload/v1754905084/Google_Play_Store_badge_EN.svg_ksby16.webp"
        appStoreImg="https://res.cloudinary.com/dms5iulca/image/upload/v1754905273/download-on-the-app-store-apple-l_n4m2io.png"
        googlePlayLink="https://play.google.com"
        appStoreLink="https://www.apple.com/app-store/"
      />
      <Footer />
    </>
    
  );
}
