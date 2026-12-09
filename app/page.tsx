import Cover from "@/components/cover";
import History from "@/components/history";

export default function Home() {
  return (
    <main className="w-full flex flex-col">
      <Cover />
      <History/>
    </main>
  );
}