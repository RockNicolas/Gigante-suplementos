import { Apparel } from "@/components/home/Apparel";
import { Benefits } from "@/components/home/Benefits";
import { BestSellers } from "@/components/home/BestSellers";
import { Brands } from "@/components/home/Brands";
import { Categories } from "@/components/home/Categories";
import { Community } from "@/components/home/Community";
import { Hero } from "@/components/home/Hero";
import { Objectives } from "@/components/home/Objectives";
import { Offers } from "@/components/home/Offers";
import { PhysicalStore } from "@/components/home/PhysicalStore";
import { PromoBanners } from "@/components/home/PromoBanners";
import { Reviews } from "@/components/home/Reviews";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <Objectives />
      <BestSellers />
      <PromoBanners />
      <Apparel />
      <Offers />
      <Categories />
      <Brands />
      <Reviews />
      <PhysicalStore />
      <Community />
    </>
  );
}
