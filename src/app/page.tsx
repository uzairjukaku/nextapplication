import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HomeIcon, Key, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    icon: Search,
    title: "Search",
    description:
      "Browse our extensive list of properties and find the one that suits your needs.",
  },
  {
    icon: HomeIcon,
    title: "Tour",
    description:
      "Schedule a visit to your favorite properties and explore them in person.",
  },
  {
    icon: Key,
    title: "Move In",
    description:
      "Complete the purchase or rental process and move into your new home.",
  },
];
export default function Home() {
  return (
    <>
      <section
        className="relative bg-cover bg-center py-32"
        style={{
          backgroundImage: "url('/images/propertyimage (1).jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto px-4 text-center text-white z-10">
          <h1 className="text-5xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-xl mb-8">
            Discover the perfect property in your ideal location
          </p>
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4">
            <Input
              type="text"
              placeholder="Enter location, property type, or keywords"
              className="flex-grow text-black bg-white"
            />
            <Link href="/properties">
              <Button size="lg" className="w-full sm:w-auto">
                Search Properties
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="bg-primary text-white rounded-full p-6 mb-4">
                  <step.icon size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
