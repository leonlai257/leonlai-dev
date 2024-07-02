import { CoreConfig } from '@config/app';
import { Headline, ProjectNavigation, ExperienceLink } from '@src/components';
import Image from 'next/image';
import gsap from 'gsap';
import { useEffect } from 'react';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';

export interface MainProps extends CoreConfig {}

const Main = (props: MainProps) => {
    gsap.registerPlugin(ScrollTrigger);
    useEffect(() => {
        const items: gsap.DOMTarget[] = gsap.utils.toArray('#item');

        items.forEach((item, i) => {
            var tl = gsap.timeline({
                scrollTrigger: {
                    trigger: item,
                    start: 'bottom bottom',
                    end: 'top top',
                    markers: true,
                    scrub: true,
                },
            });
            tl.to(item, {
                y: 0,
                opacity: 1,
            });
        });

        // gsap.fromTo(
        //     '#item',
        //     {
        //         opacity: 0,
        //         y: 100,
        //     },
        //     {
        //         opacity: 1,
        //         y: 0,
        //         duration: 1.0,
        //         stagger: 0.3,
        //         ease: 'power3.inOut',
        //         scrollTrigger: {
        //             trigger: '#container',
        //             start: 'top top',
        //             end: 'top+=20% top',
        //             scrub: true,
        //             markers: true,
        //         },
        //     }
        // );
    }, []);

    const { contact = [], projects = [], experiences = [] } = props;

    return (
        <div id="container" className="flex flex-col w-full h-full z-50 gap-4">
            <Headline id="item" />

            <div
                id="item"
                className="as-fade-in-item p-20 w-full h-full flex flex-col lg:flex-row gap-16 items-center justify-center"
            >
                <div className="max-w-[50vw]  relative z-10">
                    <Image
                        src="/photo.jpeg"
                        alt="photo"
                        width={1920}
                        height={1080}
                        style={{
                            height: 'auto',
                            width: '100%',
                        }}
                    />
                    <div className="absolute top-[4%] z-[-1] left-[4%] h-auto w-full bg-secondary aspect-[8/12]" />
                </div>
                <div className="flex flex-col justify-center gap-y-4 text-white pointer-events-auto text-body">
                    <div className="flex flex-col justify-center">
                        <div className="relative z-10 text-title uppercase ml-1">
                            <div className="text-accent">About Me</div>
                            <div className="as-shadow">About Me</div>
                        </div>

                        <div className="bg-secondary p-4 text-shadow-sm shadow-black-textShadow">
                            I am a Software Engineer based in Toronto, Canada,
                            with 5 years of industry experience and expertise in
                            Full Stack Web Development. I am highly motivated
                            and versatile with strong problem-solving and
                            communication skills. I am also great at delivering
                            robust solutions and visually stunning website.
                        </div>
                    </div>
                    <div className="flex flex-col justify-center ">
                        <div className="relative z-10 text-title uppercase ml-1">
                            <div className="text-accent">Contact</div>
                            <div className="as-shadow">Contact</div>
                        </div>
                        <div className="flex flex-col bg-secondary p-4 gap-2">
                            <div className="text-shadow-sm shadow-black-textShadow">
                                Feel free to reach out to me through any of the
                                following:
                            </div>
                            <div className="flex flex-col gap-2">
                                {contact.map((c) => {
                                    return (
                                        <a
                                            key={c.name}
                                            href={c.url}
                                            target="_blank"
                                            className="btn relative z-10 text-label uppercase bg-primary text-secondary px-2 py-1 w-fit h-fit whitespace-nowrap"
                                        >
                                            {c.name}: {c.alias}
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-8 w-full mb-80">
                <div
                    id="item"
                    className="as-fade-in-item w-full h-full flex items-start gap-4 flex-col"
                >
                    <div className="flex flex-col justify-center w-2/3">
                        <div className="relative z-10 text-headline flex gap-4 items-center uppercase ml-1">
                            <div className="text-accent">Past Experience</div>
                            <div className="as-shadow">Past Experience</div>
                        </div>
                        <div className="flex flex-col gap-y-2 w-full items-start px-1">
                            <div className="relative z-10 text-label uppercase bg-primary text-secondary px-2 py-0 w-fit h-fit whitespace-nowrap">
                                Hover to expand & learn more!
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2 w-full flex-col items-start px-4 py-1">
                        {experiences.map((experience, i) => {
                            return (
                                <ExperienceLink
                                    key={i}
                                    experience={experience}
                                />
                            );
                        })}
                    </div>
                </div>
                <div
                    id="item"
                    className="as-fade-in-item flex flex-col gap-4 w-full justify-start"
                >
                    <div className="flex flex-col justify-center w-2/3">
                        <div className="relative z-10 text-headline flex gap-4 items-center uppercase ml-1">
                            <div className="text-accent">Projects</div>
                            <div className="as-shadow">Projects</div>
                        </div>
                        <div className="flex flex-col bg-secondary p-4 gap-y-1">
                            <div className="text-shadow-sm shadow-black-textShadow">
                                I have worked on a great variety of projects in
                                my career, ranging from web applications for
                                industry-leading company to Mixed Reality game
                                for the Hololens:
                            </div>
                            <div className="flex flex-col gap-y-2 w-full items-end px-1">
                                <div className="relative z-10 text-label uppercase bg-primary text-secondary px-2 py-0 w-fit h-fit whitespace-nowrap">
                                    Hover & Click to learn more!
                                </div>
                            </div>
                        </div>
                    </div>

                    <ProjectNavigation projects={projects} />
                </div>
            </div>
        </div>
    );
};

export default Main;
