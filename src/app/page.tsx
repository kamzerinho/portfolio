

import { FloatingDock } from "@/components/ui/floating-dock";
import { BackgroundLines } from "@/components/ui/background-lines";
import { IconHome, IconBriefcase2, IconMail, IconBrandGithub } from "@tabler/icons-react";

export default function Home() {
  return (
    
    <BackgroundLines className="bg-white dark:bg-black">
      <div className="flex flex-col items-center justify-center h-full">
          <div className="flex flex-col gap-4 items-center justify-center">
            <h1 className="text-4xl font-bold text-center">Hello, I am Kamil</h1>
            <p className="text-lg text-center">I am a software engineer</p>
          </div>
        
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center pb-20 sm:p-10">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <FloatingDock items={[
          {
            title: "Home",
            icon: <IconHome />,
            href: "/",
          },
          {
            title: "Projects",
            icon: <IconBriefcase2 />,
            href: "/projects",
          },
            {
              title: "Send me a message",
              icon: <IconMail />,
              href: "/form",
            },
            {
              title: "Github",
              icon: <IconBrandGithub />,
              href: "https://github.com/kamzerinho",
            },
        ]}></FloatingDock>
        
      </main>
    </div>
    </div>
    </BackgroundLines>

  );
}
