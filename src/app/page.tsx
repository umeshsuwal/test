import Footer from "@/components/Footer";
import { Navbar } from "@/components/NavBar";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold">Welcome to SajhaMela</h1>
          <p className="mt-4 text-gray-600">
            Your one-stop solution for all your needs.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
