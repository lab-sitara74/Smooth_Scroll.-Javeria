"use client";
import React from "react";
import ImageList from "@/components/ImageList";
import { SparklesCore } from "@/components/ui/sparkles";
import SmoothScroll from "@/components/SmoothScrolling"; // wrapper for lenis
import { LampDemo } from "@/components/ui/lamp"; // import your Lamp component
// import { ColourfulText } from "@/components/ui/ColourfulText";


export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative flex flex-col items-center justify-center w-full min-h-screen p-16 xl:p-32">
        {/* Particles background */}
        <SparklesCore
          className="absolute inset-0 -z-10"
          background="transparent"
        />
        
    {/* <div className="min-h-screen bg-black flex items-center justify-center">
      <ColourfulText text="My Sticky Scroll Project" />
    </div> */}



        {/* Lamp Section */}
        <LampDemo />

        {/* Other Page Content */}
        <ImageList />
      </main>
    </SmoothScroll>
  );
}
