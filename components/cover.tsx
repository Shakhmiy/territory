import Image from "next/image";
import Stroke from "@/public/Stick.svg";
import Arrow from "@/public/Arrow.svg";
import Strokelf from "@/public/Strokelf.svg"
import Link from "next/link";

export default function Cover() {
  return (
      <div className="w-full min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/Fontcover.svg')" }}>

        <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[300px]">

          <div className="flex flex-row justify-between gap-4 py-[20px] border-b border-[#E8DFC7]/25">

            <div className="flex flex-row gap-[13px]">
              <p className="font-roboto text-base text-[#F1E8D2] font-semibold">
                Твоя <br /> территория
              </p>
              <Image src={Stroke} width={1} height={48} alt="" />
              <p className="font-roboto text-base text-[#F1E8D2] flex items-center font-semibold">
                26 КАДР
              </p>
            </div>

            <Link href="#map" className="flex justify-center transition-all duration-200 hover:bg-[#1E1E1E]/40 px-2">
              <div className="flex flex-row gap-[11px]">
                <p className="font-golos text-base text-[#F1E8D2] flex items-center font-medium">Маршрут</p>
                 <Image src={Arrow} width={16} height={16} alt="" />
              </div>
            </Link>

          </div>

          <div className="flex flex-col">

            <div className="flex flex-row gap-[11px] mb-[20px]">
              <Image src={Strokelf} width={32} height={1} alt="" />
              <p className="font-golos text-lg text-[#E5DFC9] font-medium">Пеший аудиогид · Хамовники</p>
            </div>

            <span className="text-[50px] italic text-[#E6B367] font-pt-serif mb-8">Гуляем по парку</span>
            
            <p className="text-[137px] text-[#F3EAD4] font-semibold font-roboto leading-[0.9]">
              <span className="block">УСАДЬБЫ</span>
              <span className="block">ТРУБЕЦКИХ</span>
            </p>

            <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">Услышьте истории парка «Усадьба Трубецких» — от <br /> старого дома до мостов над прудом.</p>
            
          </div>

        </div>

      </div>
  );
}