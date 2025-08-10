import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import HomePagePart1 from "../components/HomePage/Part-1"
import HomePagePart2 from "../components/HomePage/Part-2"


export default function Home() {
  return (
    <div className='flex flex-col justify-center items-center bg-gray-900'>
      <HomePagePart1/>
      <HomePagePart2/>
    </div>
  );
}
