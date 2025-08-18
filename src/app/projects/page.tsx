import {FocusCards} from "@/components/ui/focus-cards"
import {FloatingNav} from "@/components/ui/floating-navbar"
import { IconHome, IconBriefcase2, IconMail, IconBrandGithub } from "@tabler/icons-react";
import { LampContainer } from "@/components/ui/lamp";

export default function Projects() {
	return (
		<>
        
			<FloatingNav
				navItems={[
					{name: "Home", link: "/", icon: <IconHome /> },
					{name: "Projects", link: "/projects", icon: <IconBriefcase2 />},
					{name: "Form", link: "/form", icon: <IconMail />},
                    {name: "Github", link: "https://github.com/kamzerinho", icon: <IconBrandGithub />},                 
				]}></FloatingNav>
                <div className="">
                <LampContainer>
			<div className="flex flex-col items-center justify-center h-full gap-2 pt-[400px]">
            
            
				<h1 className="text-4xl font-bold text-center py-10">Projects</h1>
				<p className="text-lg text-center pb-10">
					Here are some of the projects I have worked on
				</p>
				<div className="flex flex-col items-center justify-center">
					<div className="flex flex-col items-center justify-center">
                    
						<FocusCards
							cards={[
								{
									title: "Windoorvision",
									src: "/images/windoor.png",
									link: "https://windoorvision.eu/",
								},
								{
									title: "HBM",
									src: "/images/hbm.png",
									link: "https://hbm.com.pl/",
								},
								{
									title: "Kamir",
									src: "/images/kamir-1.png",
									link: "https://kamir.pl/",
								},
								{
									title: "Drive with me",
									src: "/images/drivewithme.png",
									link: "https://drivewithme.pl/",
								},
								{
									title: "LGMG",
									src: "/images/podnosniki.png",
									link: "https://server654672.nazwa.pl/podnosniki/",
								},
								
							]}></FocusCards>
                           
					</div>
				</div>
                
			</div>
            </LampContainer>
            </div>
		</>
	)
}
