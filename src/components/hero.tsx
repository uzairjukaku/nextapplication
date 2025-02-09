import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary to-primary-foreground text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Find Your Dream Home</h1>
        <p className="text-xl mb-8">
          Discover the perfect property in your ideal location
        </p>
        <div className="max-w-2xl mx-auto flex">
          <Input
            type="text"
            placeholder="Enter location, property type, or keywords"
            className="flex-grow mr-2 text-black"
          />
          <Button variant="secondary">Search</Button>
        </div>
      </div>
    </section>
  );
}
