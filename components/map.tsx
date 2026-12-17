"use client";

import { useState } from "react";
import Image from "next/image";
import Maps from "@/public/Map.png";
import ArrowList from "@/public/ArrowList.svg"
import Arrow from "@/public/arrowrightbl.svg"
import Scan from "@/public/scan.svg"
import Headphones from "@/public/headphones.svg"
import Gorodom from "@/public/Gorodom.jpg"
import Konushnya from "@/public/Konushnya.jpg"
import Pamyat from "@/public/pamyat.jpg"
import Tchar from "@/public/tchar.jpg"
import Love from "@/public/love.jpg"
import Dog from "@/public/dog.jpg"
import Territory from "@/public/territory.jpg"
import Orange from "@/public/orange.jpg";
import Ugolock from "@/public/ugolock.jpg";
import Rebellion from "@/public/Rebellion.jpg";
import Anderson from "@/public/Anderson.jpg";
import Link from "next/link";

export default function Map() {

  type Stop = {
    id: string;
    title: string;
    description: string;
  };
  const [selectedStop, setSelectedStop] = useState<Stop | null>(null);
  const [activeTab, setActiveTab] = useState("map");

  const audioLinks: Record<string, string> = {
  "01": "#gorddom",
  "02": "#konyshnia",
  "03": "#pamyat",
  "04": "#Tsar",
  "05": "#love",
  "06": "#dog",
  "07": "#territory",
  "08": "#orange",
  "09": "#ugolock",
  "10": "#rebellion",
  "11": "#anderson",
};

  return (
    <div className="max-w-full min-h-screen bg-cover bg-center bg-[#101915]">

        <div id="map"  className="max-w-[1296px] w-full mx-auto px-4">

            <div className="flex flex-col gap-15">

                <div className="flex flex-row justify-between items-end border-b border-[#D5DAC1]/25 py-5">

                    <div className="flex flex-col gap-[14px]">
                        <p className="font-roboto font-black text-[74px] text-semibold text-[#F5ECD8]">Карта прогулки</p>
                        <p className="font-golos text-[13px] text-[#D3DDCE]">Выберите остановку на схеме парка</p>
                    </div>


                    <div className="flex items-end flex-col border border-[#C5D0BA]/21 h-[40px]">

                         <button 
                             onClick={() => setActiveTab("map")}
                            className={`w-[161px] w-1/2 font-golos text-[13px] text-center 
                            ${activeTab === "map"
                            ? "bg-[#E6B367] text-black"
                            : "text-white"
                            }`}>
                                Карта

                        </button>

                        <button
                            onClick={() => setActiveTab("list")}
                            className={`w-[161px] w-1/2 font-golos text-[13px] text-center
                            ${activeTab === "list"
                                ? "bg-[#E6B367] text-black"
                                : "text-white"
                            }`}>
                            Список
                        </button>

                    </div>

                </div>
                
                    {activeTab === "map" && (
                    <div className="w-full flex items-start gap-8">
                        <div className={`relative transition-all duration-700 ease-in-out
                        ${selectedStop ? "w-[68%]" : "w-full max-w-[888px] mx-auto"}`}>
                        <Image src={Maps} width={888} height={600} alt="" className="w-full h-auto"/>

                        <button
                            onClick={() => setSelectedStop({
                            id: "01",
                            title: "Господский дом",
                            description: "Здесь, у входа с Усачёвой улицы, стоял деревянный дом Трубецких." })}
                            className="absolute  w-[40px] h-[40px] left-[20%] top-[20%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            01
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "02",
                            title: "Конюшня",
                            description: "Усадебные лошади жили здесь ещё в царские времена." })}
                            className="absolute  w-[40px] h-[40px] left-[69%] top-[36%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            02
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "03",
                            title: "Память о войне",
                            description: "Памятный камень напоминает о зенитной батарее, которая защищала район во время войны." })}
                            className="absolute  w-[40px] h-[40px] left-[83%] top-[22%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            03
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "04",
                            title: "Царь-гора и экотропа",
                            description: "С этого холма катались дети. Рядом — экотропа среди старых деревьев." })}
                            className="absolute w-[40px] h-[40px] left-[90%] top-[47%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            04
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "05",
                            title: "Памятник любви",
                            description: "За аркой, увитой девичьим виноградом, ищите бронзовое дерево с секретом." })}
                            className="absolute  w-[40px] h-[40px] left-[83%] top-[69%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            05
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "06",
                            title: "Собаки, Пушкин и мосты",
                            description: "От собачьей площадки пройдём через площадь Пушкина к двум мостам над прудом" })}
                            className="absolute w-[40px] h-[40px] left-[45%] top-[47%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            06
                        </button>
                        
                        <button
                            onClick={() => setSelectedStop({
                            id: "07",
                            title: "Твоя территория",
                            description: "Деревянный Восьмерик, где проходят выставки и мастер-классы." })}
                            className="absolute w-[40px] h-[40px] left-[64%] top-[75%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            07
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "08",
                            title: "Оранжерея",
                            description: "Мандарин, финиковая пальма и кофейное дерево растут в нескольких шагах от парковых дорожек." })}
                            className="absolute w-[40px] h-[40px] left-[72%] top-[57%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            08
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "09",
                            title: "Живой уголок",
                            description: "У гуся Ромы и гусыни Джульетты есть имена, которые придумали посетители парка." })}
                            className="absolute w-[40px] h-[40px] left-[55%] top-[62%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            09
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "10",
                            title: "Rébellion Clubhouse",
                            description: "Кофейня на Комсомольском проспекте и партнёр аудиогида." })}
                            className="absolute w-[40px] h-[40px] left-[3%] top-[65%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            10
                        </button>

                        <button
                            onClick={() => setSelectedStop({
                            id: "11",
                            title: "Кафе «Андерсон»",
                            description: "Финальная остановка маршрута — семейное кафе на улице Льва Толстого.." })}
                            className="absolute w-[40px] h-[40px] left-[94%] top-[85%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold hover:bg-yellow-600"
                            >
                            11
                        </button>

                    </div>
    
                    {selectedStop && (
                        <div className="w-[32%] flex flex-col gap-5
                            animate-in fade-in slide-in-from-right-5 duration-500">

                        <Image
                            src={
                                selectedStop.id === "01"
                                    ? Gorodom
                                : selectedStop.id === "02"
                                    ? Konushnya
                                : selectedStop.id === "03"
                                    ? Pamyat
                                : selectedStop.id === "04"
                                    ? Tchar
                                : selectedStop.id === "05"
                                    ? Love   
                                : selectedStop.id === "06"
                                    ? Dog  
                                : selectedStop.id === "07"
                                    ? Territory
                                : selectedStop.id === "08"
                                    ? Orange
                                : selectedStop.id === "09"
                                    ? Ugolock
                                : selectedStop.id === "10"
                                    ? Rebellion
                                : selectedStop.id === "11"
                                    ? Anderson
                                : Gorodom
                            }
                            width={405}
                            height={260}
                            alt=""
                            className="w-full h-auto object-cover"
                        />

                            <div className="flex items-center justify-between">

                                <p className="font-golos text-[13px] text-[#E6B367]">
                                    {selectedStop.id} / 11
                                </p>

                                    <button
                                        onClick={() => setSelectedStop(null)}
                                        className=" flex flex-col justify-center items-center font-golos text-[12px] text-[#D3DDCE]
                                        hover:text-[#E6B367] transition-colors"
                                    >
                                            <Image src={Scan} width={16} height={16} alt=""/>
                                            <p>Вся карта</p>
                                    </button>

                            </div>

                            <h2 className="font-roboto font-black text-[36px]
                                text-[#F5ECD8]">
                                {selectedStop.title}
                            </h2>

                            <p className="font-golos text-[14px]
                                text-[#D3DDCE]">
                                {selectedStop.description}
                            </p>
                            
                             <Link href={audioLinks[selectedStop.id]} className="w-full h-[44px] bg-[#E6B367] text-black font-golos text-[13px] justify-between px-2 flex flex-row hover:bg-[#F0C27F] transition-colors font-semibold">
                                    <div className="flex justify-start gap-2">
                                        <Image src={Headphones} width={16} height={16} alt=""/>
                                        <p className="flex items-center">Открыть аудиоглаву</p>
                                    </div>
                                    <Image src={Arrow} width={24} height={24} alt=""/>
                            </Link>
                        </div>
                    )}

                </div>
                )}

                {activeTab === "list" && (
                    <div className="flex flex-row gap-5">
                        <div className="flex flex-col">

                                <Link href="#gorddom">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">01</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Господский дом</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#pamyat">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">03</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Память о войне</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#love">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">05</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Память любви</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#territory">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">07</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Твоя территория</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#ugolock">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">09</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Живой уголок</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#anderson"> 
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">11</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Кафе «Андерсон»</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>
                        </div>
                        <div className="flex flex-col">

                                <Link href="#konyshnia">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">02</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Конюшня</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#Tsar">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">04</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Царь-гора и экотропа</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#dog">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">06</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Собаки, Пушкин и мосты</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#orange">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">08</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Оранжерея</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                                <Link href="#rebellion">
                                    <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                        <div  className="flex flex-row gap-8">
                                            <p className="flex font-golos text-[13px] text-[#E6B367] items-center">10</p>
                                            <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Rébellion Clubhouse</p>
                                        </div>
                                        <Image src={ArrowList} width={24} height={24} alt=""/>
                                    </div>
                                </Link>

                        </div>
                    </div>
                )}

                

            </div>

        </div>

    </div>
  );
}
