export const Headline = (props: any) => {
    return (
        <div className="flex flex-col w-full items-center my-20">
            <div className="relative flex z-10 text-welcome w-fit h-fit">
                <div className="">Leon Lai</div>
                <div className="absolute whitespace-nowrap left-[1.2%] top-[2.4%] text-secondary z-[-1] cursor-none">
                    Leon Lai
                </div>
            </div>
            <div className="bg-primary text-background text-display px-4 py-2">
                Full Stack Developer
            </div>
        </div>
    );
};
