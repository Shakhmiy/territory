import Cover from "@/components/cover";
import History from "@/components/history";
import Map from "@/components/map"
import About from "@/components/about"

export default function Home() {
  return (
    <main className="w-full flex flex-col">
      <Cover />
      <Map />
      <History/>
      <About/>
    </main>
  );
}