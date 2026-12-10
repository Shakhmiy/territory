import Cover from "@/components/cover";
import History from "@/components/history";
import Map from "@/components/map"

export default function Home() {
  return (
    <main className="w-full flex flex-col">
      <Cover />
      <Map />
      <History/>
    </main>
  );
}