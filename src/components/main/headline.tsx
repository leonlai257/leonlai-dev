import { ChevronDownIcon, DoubleArrowDownIcon } from '@radix-ui/react-icons';

export const Headline = (props: any) => {
    return (
        <div className="flex min-h-[60vh] flex-col w-full items-center justify-center px-20 relative">
            <div className="relative flex z-10 text-welcome w-fit h-fit">
                <div className="">Leon Lai</div>
                <div className="absolute whitespace-nowrap left-[1.2%] top-[2.4%] text-secondary z-[-1] cursor-none">
                    Leon Lai
                </div>
            </div>
            <div className="bg-primary text-background text-display px-4 py-2">
                Full Stack Developer
            </div>

            <div className="absolute bottom-0 right-0 flex gap-1 items-center animate-bounce text-body text-accent">
                Scroll
                <DoubleArrowDownIcon className="w-6 h-6 text-accent " />
            </div>
        </div>
    );
};
