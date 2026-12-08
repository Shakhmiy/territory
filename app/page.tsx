import Image from "next/image";
import Stroke from "@/public/Stick.svg";
import Arrow from "@/public/Arrow.svg";
import Strokelf from "@/public/Strokelf.svg"
import Link from "next/link";
import Cover from "@/components/cover";

export default function Home() {
  return (
    <main className="w-full flex flex-col">
      <Cover />
      <Cover />
    </main>
  );
}