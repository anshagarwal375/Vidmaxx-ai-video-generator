import { PenTool, Settings2, UploadCloud } from "lucide-react";

const steps = [
    {
        icon: <PenTool className="h-8 w-8 text-white" />,
        step: "01",
        title: "Input Your Prompt",
        description: "Simply describe what kind of video you want. Our AI understands context, tone, and style preferences instantly."
    },
    {
        icon: <Settings2 className="h-8 w-8 text-white" />,
        step: "02",
        title: "AI Customization",
        description: "Review the generated video. Tweak scripts, change voiceovers, or swap visuals with our intuitive editor."
    },
    {
        icon: <UploadCloud className="h-8 w-8 text-white" />,
        step: "03",
        title: "Schedule & Publish",
        description: "One-click publish or schedule for later. Connect your accounts and let VidMaxx handle the posting."
    }
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-neutral-900 border-y border-neutral-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        How VidMaxx Works
                    </h2>
                    <p className="mt-4 max-w-[700px] text-lg text-neutral-400">
                        From idea to published viral video in three simple steps.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop Only) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-800 z-0" />

                    {steps.map((item, index) => (
                        <div key={index} className="relative z-10 flex flex-col items-center text-center">
                            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-neutral-800 border-4 border-neutral-900 shadow-xl mb-6">
                                {item.icon}
                            </div>
                            <div className="inline-block rounded-full bg-neutral-800 px-3 py-1 text-xs font-medium text-neutral-400 mb-4">
                                Step {item.step}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                            <p className="text-neutral-400 max-w-xs">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
