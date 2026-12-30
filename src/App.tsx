import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MoonMenu } from "./components/MoonMenu";
import { MusicPlayer } from "./components/MusicPlayer";
import { Sky } from "./components/Sky";
import { DateIdeas } from "./sections/DateIdeas";
import { Ending } from "./sections/Ending";
import { Garden } from "./sections/Garden";
import { Letter } from "./sections/Letter";
import { Opening } from "./sections/Opening";
import { OpenWhen } from "./sections/OpenWhen";
import { Scrapbook } from "./sections/Scrapbook";
import { StarMessages } from "./sections/StarMessages";
import { Welcome } from "./sections/Welcome";

export default function App() {
  const [opened, setOpened] = useState(false);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (opened) main.current?.focus({ preventScroll: true });
  }, [opened]);

  return (
    <>
      <Sky opened={opened} />
      <AnimatePresence>{!opened && <Opening key="opening" onOpen={() => setOpened(true)} />}</AnimatePresence>
      {opened && (
        <>
          <MoonMenu />
          <main ref={main} tabIndex={-1} className="relative z-10 overflow-x-clip outline-none">
            <Welcome />
            <Scrapbook />
            <Garden />
            <Letter />
            <OpenWhen />
            <DateIdeas />
            <StarMessages />
            <Ending />
          </main>
          <MusicPlayer />
        </>
      )}
    </>
  );
}
