import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-oldLace text-spaceCadet">
      <Header />
      <main className="flex-1 container mx-auto px-6 py-10">{children}</main>
      <Footer />
    </div>
  );
}
