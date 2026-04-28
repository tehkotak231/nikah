"use client";

import { useState } from "react";
import Opening from "@/components/Opening";
import CustomCursor from "@/components/CustomCursor";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import RSVP from "@/components/RSVP";
import Gift from "@/components/Gift";
import Closing from "@/components/Closing";
import MusicPlayer from "@/components/MusicPlayer";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <>
      <CustomCursor />
      {!isOpened ? (
        <Opening onOpen={() => setIsOpened(true)} />
      ) : (
        <main className="relative bg-[var(--bg-primary)]">
          <NavBar />
          <MusicPlayer />
          <Hero />
          <SectionDivider />
          <Story />
          <SectionDivider flip />
          <Events />
          <SectionDivider />
          <Gallery />
          <SectionDivider flip />
          <RSVP />
          <SectionDivider />
          <Gift />
          <SectionDivider flip />
          <Closing />
        </main>
      )}
    </>
  );
}
