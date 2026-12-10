"use client";

import { useState } from "react";
import Image from "next/image";
import Strokelf from "@/public/Strokelf.svg"
import Audio from "@/public/audio.svg"
import Play from "@/public/play.svg"
import Sound from "@/public/sound.svg"
import Mten from "@/public/mten.svg"
import Pten from "@/public/pten.svg"
import Volume from "@/public/volume.svg"
import Slider from "@/public/slider.svg"
import Link from "next/link";

export default function History() {
  const [isOpen, setIsOpen] = useState(false);
  return (
      <div className="max-w-full min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/Fonthistory.svg')" }}>

        <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px]">

          <div className="flex flex-col gap-[60px]">
            <div className="flex flex-col mt-[150px]">

                <div className="flex flex-row gap-[11px] mb-[20px]">
                <Image src={Strokelf} width={32} height={1} alt="" />
                <p className="text-[30px] italic text-[#E6B367] font-pt-serif">1683</p>
                </div>
                
                <p className="text-[137px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                <span className="block">КАК ПОЯВИЛСЯ</span>
                <span className="block">ПАРК</span>
                </p>

                <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">Князь Василий Голицын получил землю в Хамовниках. Позже она <br /> перешла к Юрию Трубецкому. Так здесь появилась усадьба с <br /> большим садом и двумя прудами.</p>
                
            </div>

            <div className="flex justify-end">
                <div className=" bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                    <div className="flex flex-col gap-[6px] mx-[15px] mb-[10px] mt-[10px]">

                        <div className="flex flex-row gap-[138px]">
                            <div className="flex flex-row gap-[6px]">
                                <Image src={Audio} width={16} height={16} alt="" />
                                <p className="font-golos font-semibold text-[12px] text-[#F0EAD4]"> Аудиоглава </p>
                            </div>
                            <p className="text-golos text-[12px] text-[#B7C0AF]">Пробная озвучка</p>
                        </div>

                        <div className="flex flex-row gap-[10px]">
                            <Image src={Play} width={46} height={46} alt="" />
                            <div className="flex flex-col gap-[3px]">
                                <Image src={Sound} width={268} height={36} alt="" />
                                <div className="flex flex-row gap-[208px]">
                                    <p className="text-golos text-[#E6B367] text-[11px]">00:00</p>
                                    <p className="text-golos text-[#B7C0AF] text-[11px]">00:45</p> 
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-row gap-[150px] border-t border-[#708573]/33 py-[10px]">
                            <div className="flex flex-row gap-[15px]">
                                <Image src={Mten} width={23} height={23} alt="" />
                                <Image src={Pten} width={23} height={23} alt="" />
                            </div>
                            <div className="flex flex-row gap-[15px]">
                                <Image src={Volume} width={16} height={16} alt="" />
                                <Image src={Slider} width={80} height={8} alt="" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>

        <div className="flex flex-row  justify-between items-start gap-8 border-t border-[#D5DAC1]/22 py-[20px]">
            <div>
                <div className="flex flex-row gap-[15px] mt-2">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center gap-2 font-golos text-[#D9DECE] text-[13px] font-semibold">
                        <span className="text-[#D9AE62] text-xl">
                            {isOpen ? "x" : "+"}
                        </span>
                        {isOpen ? "Скрыть историю" : "Читать историю"}
                    </button>
                    </div>

                {isOpen && (
                <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[16px] bg-[#111E16]">
                    <p>
                        Царь Иван V выделил Василию Голицыну двенадцать с половиной <br />
                        десятин земли. В 1689 году регентство царевны Софьи закончилось, 
                        Голицына лишили имущества и отправили в ссылку. Загородное 
                        владение он успел подарить племяннику, Юрию Трубецкому.
                        <br/>
                        <br/>
                        Трубецкие построили господский дом и разбили вокруг него сад. В <br /> 
                        усадьбе появились оранжерея, беседки, теплицы, конюшня и плодовый сад.
                    </p>
                </div>
                )}
            </div>

            <div className="flex justify-center items-center">
                <p className="font-golos text-[#D9DECE] text-[11px] flex">Летняя аллея и цветники · общий вид парка</p>
            </div>

          </div>

        </div>

      </div>
  );
}
