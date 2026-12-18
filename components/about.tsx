"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Map from "@/public/map.svg"
import Audio from "@/public/audio.svg"
import Play from "@/public/play.svg"
import Sound from "@/public/sound.svg"
import Mten from "@/public/mten.svg"
import Pten from "@/public/pten.svg"
import Volume from "@/public/volume.svg"
import Slider from "@/public/slider.svg"
import Ar from "@/public/ar.svg"
import Arr from "@/public/arr.svg"
import Link from "next/link";

export default function About() {  
  const [isOpen, setIsOpen] = useState(false);
 
  const [activeStop, setActiveStop] = useState(0);

  const scrollRef = useRef<HTMLElement | null>(null);

  const goToStop = (index: number) => {
        const main = scrollRef.current;
        if (!main) return;

        const sections = main.querySelectorAll("section");
        const target = sections[index];

        if (!target) return;

        const left =
            target.getBoundingClientRect().left -
            main.getBoundingClientRect().left +
            main.scrollLeft;

        main.scrollTo({
            left,
            behavior: "smooth",
        });

        setActiveStop(index);
    };

  const handleScroll = () => {
        const main = scrollRef.current;
        if (!main) return;

        const sections = Array.from(main.querySelectorAll("section"));

        let closestIndex = 0;
        let minDistance = Infinity;

        sections.forEach((section, index) => {
            const distance = Math.abs(
                section.getBoundingClientRect().left -
                main.getBoundingClientRect().left
            );

            if (distance < minDistance) {
                minDistance = distance;
                closestIndex = index;
            }
        });

        setActiveStop(closestIndex);
    };

  return (
    <>
    <main ref={scrollRef} onScroll={handleScroll} className="w-full h-screen flex flex-nowrap overflow-x-auto overflow-y-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" >
        
        
        <section id="gorddom" className="min-h-screen snap-start shrink-0 ">
        <div className="min-w-[100vw] min-h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/Gorddom.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px]">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[100px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">господский дом</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">У входа с Усачёвой улицы стоял деревянный дом Трубецких. Его <br /> терраса выходила в парк, а с бельведера на крыше были видны сад <br /> и пруды.</p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[16px] bg-[#111E16]">
                        <p>
                            История усадьбы началась в 1683 году. Князь Василий Голицын <br /> 
                            получил участок в Хамовниках и впоследствии подарил его <br />
                            племяннику Юрию Трубецкому. При Никите Юрьевиче Трубецком <br /> 
                            здесь появился деревянный господский дом. Терраса выходила в <br />
                            парк, а с бельведера на крыше можно было любоваться садом, <br />
                            беседками и прудами.
                            <br />
                            <br />
                            В 1870-е годы усадьбу приобрёл купец Павел Немчинов. До революции <br />
                            парк называли Немчиновским садом. После 1917 года усадьбу <br /> 
                            национализировали, а в 1923-м открыли общественный парк имени <br /> 
                            Александра Мандельштама. Старый деревянный дом сгорел в 2001 <br /> 
                            году.
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Господский дом со стороны улицы <br /> Усачёва, 1997</p>
                </div>

            </div>

            </div>
        </div>
        </section>

        <section id="konyshnia" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/Konyshnia.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[100px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">конюшня</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    Лошадей держали здесь ещё в царские времена. Сегодня <br />
                    на экскурсии можно увидеть пони и узнать, как ухаживают  <br /> 
                    за лошадьми.</p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[16px] bg-[#111E16]">
                        <p>
                            У конюшни можно познакомиться с её обитателями: лошадьми и пони. 
                            На экскурсии рассказывают, как за ними ухаживают и какие яблоки им 
                            больше всего по вкусу.
                            <br />
                            <br />
                            Здесь же можно познакомиться с верховой ездой. Не каждый день <br />
                            отправляешься на такую тренировку в самом центре Москвы. 
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Занятие верховой ездой в парке, 2013</p>
                </div>

            </div>

            </div>
        </div>
        </section>

        <section id="pamyat" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/pamyat.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[100px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">память о войне</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    Памятный камень напоминает о зенитной батарее, которая стояла <br /> 
                    здесь в 1941–1943 годах. После войны парк восстанавливали <br />
                    юные натуралисты.
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                            Зенитная батарея стояла в парке в 1941–1943 годах. Почти все деревья <br />
                            пришлось вырубить, чтобы они не мешали расчётам целиться по <br />
                            самолётам. В 1943 году здесь разместилась ремонтная мастерская для<br />
                            военной техники.
                            <br />
                            <br />
                            В 1945-м в парке открыли детскую станцию юных натуралистов. Юннаты <br />
                            восстанавливали парк по плану усадьбы XVIII века и посадили плодовый <br />
                            сад там, где сейчас проходит экологическая тропа.
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Усадебный парк зимой · общий вид</p>
                </div>

            </div>

            </div>
        </div>
        </section>  

        <section id="Tsar" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/Tsar.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[80px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">Царь-гора и экотропа</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    С этого холма дети катались ещё в XX веке. Рядом проходит экотропа <br /> 
                    с аптекарским огородом и деревьями, посаженными в XIX веке. 
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                            Царь-гора — холм, с которого дети катались ещё в XX веке. Рядом <br />
                            проходит экологическая тропа с аптекарским огородом, редкими <br />
                            деревьями, кустарниками и лекарственными растениями.
                            <br />
                            <br />
                            По архивным сведениям, некоторые деревья здесь посадили ещё в <br />
                            середине XIX века. Они повидали столько людей, что уже давно поняли: <br />
                            каждое поколение считает, что в его время музыка была лучше.
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Экотропа усадьбы, 2013</p>
                </div>

            </div>

            </div>
        </div>
        </section> 

        <section id="love" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/love.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[80px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">Памятник любви</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    За аркой, увитой девичьим виноградом, ищите бронзовое <br /> 
                    дерево Григория Потоцкого. В его сердце есть отверстие <br />
                    для поцелуя.
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                            Если войти в парк со стороны Несвижского переулка, на перекрёстке дорожек увидите скульптуру Григория Потоцкого. «Памятник любви» отлили из бронзы в 2004 году. Его высота — три с половиной метра.
                            <br />
                            <br />
                            Автор предлагает влюблённым найти отверстие в сердце и поцеловаться сквозь него. По его задумке, такой поцелуй поможет им всегда оставаться вместе.
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Памятник любви Григория Потоцкого, 2011</p>
                </div>

            </div>

            </div>
        </div>
        </section>

        <section id="dog" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/dog.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[80px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">cобаки, пушкин <br /> и мосты</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    От собачьей площадки пройдём через площадь Пушкина к Горбатому <br />
                    и Прямому мостам над прудом. Пушкин бывал в этой усадьбе.
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                           На собачьей площадке собаки занимаются, а хозяева учатся главному городскому навыку — вовремя говорить «нельзя». По соседству находится площадь Пушкина. Иван Дмитриевич Трубецкой приходился троюродным братом отцу Александра Сергеевича, и поэт бывал в усадьбе
                            <br />
                            <br />
                            Над прудом два моста: Горбатый и Прямой. Со временем очертания пруда упростились, и остался один остров. Центральную аллею, которая вела от господского дома к воде, сравнивали с ключом, а пруд — с замочной скважиной.
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Памятник любви Григория Потоцкого, 2011</p>
                </div>

            </div>

            </div>
        </div>
        </section>

        <section id="territory" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/Territory.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[80px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">твоя территория</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    В деревянном Восьмерике проходят выставки и мастер-классы. На <br />
                    занятиях рисуют, изучают естественные науки и пробуют себя в ИТ.
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                           Раньше это место называлось «Точка варения». Здесь дети и взрослые пробуют новое: от рисунка и естественных наук до ИТ и творческих мастерских. <br />
                            <br />
                           В Восьмерике проходят выставки и мастер-классы. Рядом находятся оранжерея и живой уголок. Конюшня и экотропа тоже входят в систему образовательных площадок колледжа.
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
        </section>  

        <section id="orange" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/orange.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[80px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">оранжерея</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    В парковой оранжерее растут мандарин, финиковая пальма и <br />
                    кофейное дерево. Здесь же можно увидеть венерину мухоловку.
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                           Оранжереи с экзотическими растениями были частью дворянских усадеб. Современное здание появилось при обновлении парка в начале 2000-х. Здесь можно увидеть суккуленты, хвойные, лианы и тропические растения.
                            <br />
                            <br />
                           Загляните в уголок с венериной мухоловкой. Здесь даже растения не прочь пообедать. А ещё в оранжерее растёт араукария и проходят занятия по ботанике.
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
        </section> 

        <section id="ugolock" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/ugolock.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[80px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">живой уголок</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    В живом уголке обитают гуси, утки, попугаи и белка. Гусь Рома и <br />
                    гусыня Джульетта получили свои имена от посетителей парка.
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                           В живом уголке можно встретить гусей, уток, цесарок, попугаев и белку. Местные любят сюда заглядывать и давать обитателям имена. Так появились гусь Рома, который считает себя здесь главным, и его подруга Джульетта.
                            <br />
                            <br />
                           В разные годы в зверинце жили енотовидная собака, ворон, филин и пеликаны. Позже здесь были кролики, черепахи, козы и даже обезьяна.
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Бельчатник в усадебном парке, 2019</p>
                </div>

            </div>

            </div>
        </div>
        </section> 

        <section id="rebellion" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/rebellion.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between">

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[80px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">Rébellion <br /> Clubhouse</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    Эта остановка за пределами парка. Кофейня Rébellion Clubhouse, <br />
                    партнёр аудиогида, находится на Комсомольском проспекте, 24, <br />
                    строение 1
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                           У маршрута есть остановка за пределами парка. Rébellion Clubhouse <br />
                           находится по адресу: Комсомольский проспект, 24, строение 1.
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Парк усадьбы · общий вид</p>
                </div>

            </div>

            </div>
        </div>
        </section> 

        <section id="anderson" className="min-h-screen snap-start">
        <div className="min-w-[100vw] h-screen shrink-0 snap-start bg-cover bg-center" style={{ backgroundImage: "url('/anderson.svg')" }}>

            <div className="max-w-[1296px] w-full mx-auto px-4 flex flex-col gap-[30px] ">

            <div className="flex flex-row justify-between" >

                <div className="flex flex-col mt-[150px]">
                    
                    <p className="text-[80px] text-[#F3EAD4] font-semibold font-roboto leading-[0.8]">
                    <span className="block">Кафе <br /> «Андерсон»</span>
                    </p>

                    <p className="text-[16px] text-[#F0EAD8] font-golos mt-[36px]">
                    Прогулка заканчивается в семейном кафе на улице Льва Толстого. <br />
                    Его название отсылает к сказочнику Хансу Кристиану Андерсену. <br />
                    </p>
                    
                </div>

                <div className="flex justify-end items-end">
                    <div className="h-[153px] bg-[linear-gradient(to_right,#223328,#111E16)] bg-[#111E16]/93 rounded-xl border border-2 border-[#B6C5A7]/30">
                        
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
                            {isOpen ? "Скрыть информацию о месте" : "Читать о месте"}
                        </button>
                        </div>

                    {isOpen && (
                    <div className="mt-4 w-[577px] border border-[#E8DFC7]/25 p-4 text-[#F0EAD4] font-golos text-[15px] bg-[#111E16]">
                        <p>
                           Кафе «Андерсон» находится по адресу: улица Льва Толстого, 23, корпус 1. Название отсылает к сказочнику Хансу Кристиану Андерсену. Здесь можно завершить прогулку за семейным обедом или ужином.
                            <br />
                            <br />
                           На этом наша прогулка по усадьбе Трубецких заканчивается. Спасибо, что прошли этот маршрут вместе с нами.
                        </p>
                    </div>
                    )}
                </div>

                <div className="flex justify-center items-center">
                    <p className="font-golos text-[#D9DECE] text-[11px] flex">Усадебный пруд осенью · общий вид</p>
                </div>

            </div>

            </div>
        </div>
        </section>

    </main>

    <div className="w-full h-[65px] bg-[#101915]">
    <div className="max-w-[1296px] w-full h-full mx-auto px-4 flex items-center justify-between">

        <Link href="#map">
            <div className="flex items-center gap-3">
                <Image src={Map} width={16} height={16} alt="" />
                <p className="font-golos text-[13px] text-[#F0EAD4]">
                    К карте
                </p>
            </div>
        </Link>

        <div className="flex items-center gap-[22px]">
            {Array.from({ length: 11 }).map((_, index) => (
                <button
                    key={index}
                    onClick={() => goToStop(index)}
                    aria-label={`Остановка ${index + 1}`}
                    className={`w-[10px] h-[10px] rounded-full transition-all duration-300 ${
                        activeStop === index
                            ? "bg-[#E6B367] scale-125"
                            : "bg-[#929B91] hover:bg-[#D9DECE]"
                    }`}
                />
            ))}
        </div>

        <div className="flex items-center gap-5">

            <button
                onClick={() => goToStop(Math.max(activeStop - 1, 0))}
                disabled={activeStop === 0}
                className="flex items-center gap-2 font-golos text-[13px] font-semibold text-[#F0EAD4] disabled:opacity-40"
            >
                <Image src={Arr} width={18} height={18} alt="" />
                Назад
            </button>

            <p className="font-golos text-[13px] font-semibold text-[#F0EAD4]">
                {String(activeStop + 1).padStart(2, "0")} / 11
            </p>

            <button
                onClick={() => goToStop(Math.min(activeStop + 1, 10))}
                disabled={activeStop === 10}
                className="flex items-center gap-2 font-golos text-[13px] font-semibold text-[#F0EAD4] disabled:opacity-40"
            >
                Далее
                <Image src={Ar} width={18} height={18} alt="" />
            </button>

        </div>

    </div>
    </div>

    </>
  );
}
