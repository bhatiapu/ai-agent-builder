import { Button } from "@/components/ui/button";
import Image from "next/image";
import Hero from "./_components/Hero";
import Header from "./_components/Header";

// Authentication disabled for local testing
// Original: import { UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
    </div>
  );
}
