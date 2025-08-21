import Carousel from "@/components/template/home/carousel/Carousel";

export default function Home() {
  // داده‌ی نمونه؛ بعداً می‌توانید این را از API پنل ادمین دریافت کنید
  const slides = [
    {
      id: "mouse-1",
      title: "Mouse",
      description:
        "Explore our diverse selection of electronic mice for sale, featuring cutting-edge technology, ergonomic designs, and unbeatable prices. Shop now!",
      img: "/img/mouse-img.png",
      ctaLabel: "Explore Category",
    },
    {
      id: "banner-2",
      title: "NexusHub Deals",
      description: "Discover great prices across categories with weekly offers.",
      img: "/img/mouse-img.png",
      ctaLabel: "Shop Now",
      bgClass: "bg-white",
    },
    {
      id: "account-3",
      title: "Your Account",
      description: "Sign in to track orders, manage addresses and view history.",
      img: "/img/mouse-img.png",
      ctaLabel: "Sign In",
      bgClass: "bg-gray-50",
    },
  ];

  return (
    <div>
      <Carousel slides={slides} autoplay={true}/>
    </div>
  );
}
