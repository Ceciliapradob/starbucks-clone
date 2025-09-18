import Header from "@/components/Header"
import HeroSlider from "@/components/HeroSlider"
import FeaturedProducts from "@/components/FeaturedProducts"
import Chatbot from "@/components/Chatbot"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSlider />
      <FeaturedProducts />
      <Chatbot />
    </main>
  )
}
