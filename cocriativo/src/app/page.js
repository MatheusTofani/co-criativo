import About from "@/containers/home/about/about";
import HeroSlider from "@/containers/home/carousel/carousel";
import Detail from "@/containers/home/detail/detail";
import Header from "@/containers/header/header";
import Promo from "@/containers/promo/promo";
import Novidades from "@/containers/home/news/newss";
export default function Home() {
  return (
   <>
   <Promo />
   <Header />
   <Detail />
   <HeroSlider />
   <About />
   <Novidades />
   </>
  );
}
