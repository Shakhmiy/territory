"use client";

import { useState } from "react";
import Image from "next/image";
import Maps from "@/public/Map.png";
import ArrowList from "@/public/ArrowList.svg"
import Link from "next/link";

export default function Map() {

  const [activeTab, setActiveTab] = useState("map");

  return (
    <div className="max-w-full min-h-screen bg-cover bg-center bg-[#101915]">

        <div id="map"  className="max-w-[1296px] w-full mx-auto px-4">

            <div className="flex flex-col gap-15">

                <div className="flex flex-row gap-[582px] border-b border-[#D5DAC1]/25 py-5">

                    <div className="flex flex-col gap-[14px]">
                        <p className="font-roboto font-black text-[74px] text-semibold text-[#F5ECD8]">Карта прогулки</p>
                        <p className="font-golos text-[13px] text-[#D3DDCE]">Выберите остановку на схеме парка</p>
                    </div>


                    <div className="flex items-end flex-col border border-[#C5D0BA]/21 h-[48px]">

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
                    <div className="flex justify-center items-center">
                        <div className="relative w-[888px]">
                            <Image src={Maps} width={888} height={600} alt="" className="w-full h-auto"/>
                            <button className="absolute  w-[30px] h-[30px] left-[20%] top-[20%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                01
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[71%] top-[37%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                02
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[84%] top-[23%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                03
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[90%] top-[49%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                04
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[85%] top-[72%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                05
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[45%] top-[48%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                06
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[65%] top-[77%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                07
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[72%] top-[60%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                08
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[55%] top-[62%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                09
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[5%] top-[65%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                10
                            </button>
                            <button className="absolute  w-[30px] h-[30px] left-[94%] top-[85%] rounded-full bg-[#111D16] border border-[#E9B768] text-white font-semibold">
                                11
                            </button>
                            
                        </div>
                    </div>
                )}

                {activeTab === "list" && (
                    <div className="flex flex-row gap-5">
                        <div className="flex flex-col">
                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">01</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Господский дом</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">03</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Память о войне</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">05</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Память любви</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">07</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Твоя территория</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">09</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Живой уголок</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">11</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Кафе «Андерсон»</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>
                        </div>
                        <div className="flex flex-col">
                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">02</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Конюшня</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">04</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Царь-гора и экотропа</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">06</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Собаки, Пушкин и мосты</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">08</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Оранжерея</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>

                                <div className="w-[632px] flex flex-row items-center justify-between  border-b border-[#D5DAC1]/25 py-3  transition-all duration-200 hover:bg-[#C5D0BA]/15 px-2">
                                    <div  className="flex flex-row gap-8">
                                        <p className="flex font-golos text-[13px] text-[#E6B367] items-center">10</p>
                                        <p className="font-roboto font-black text-[36px] text-semibold text-[#F5ECD8]">Rébellion Clubhouse</p>
                                    </div>
                                    <Image src={ArrowList} width={24} height={24} alt=""/>
                                </div>
                        </div>
                    </div>
                )}

                

            </div>

        </div>

    </div>
  );
}