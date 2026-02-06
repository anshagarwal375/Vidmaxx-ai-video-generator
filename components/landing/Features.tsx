import {
    Wand2,
    CalendarClock,
    Mail,
    BarChart3,
    Share2,
    Zap
} from "lucide-react";

const features = [
    {
        icon: <Wand2 className="h-6 w-6 text-purple-400" />,
        title: "AI Video Generation",
        description: "Turn text prompts into engaging short-form videos with AI-generated visuals, voiceovers, and captions."
    },
    {
        icon: <CalendarClock className="h-6 w-6 text-blue-400" />,
        title: "Smart Scheduling",
        description: "Auto-schedule your content to YouTube Shorts, Instagram Reels, and TikTok at optimal times for maximum reach."
    },
    {
        icon: <Mail className="h-6 w-6 text-green-400" />,
        title: "Email Integration",
        description: "Seamlessly embed your video content into email marketing campaigns to boost click-through rates."
    },
    {
        icon: <BarChart3 className="h-6 w-6 text-orange-400" />,
        title: "Advanced Analytics",
        description: "Track performance across all platforms in one dashboard. Understand what content resonates with your audience."
    },
    {
        icon: <Share2 className="h-6 w-6 text-pink-400" />,
        title: "Cross-Platform Sync",
        description: "Publish once, distribute everywhere. Keep your brand consistent across all major social video platforms."
    },
    {
        icon: <Zap className="h-6 w-6 text-yellow-400" />,
        title: "Instant Virality",
        description: "Leverage AI-driven trend analysis to create content that is designed to go viral from day one."
    }
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-neutral-950">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl mb-4">
                        Everything You Need to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                            Dominate Social Media
                        </span>
                    </h2>
                    <p className="max-w-[700px] text-lg text-neutral-400">
                        Stop spending hours editing. Let VidMaxx handle the heavy lifting so you can focus on creativity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-all hover:border-neutral-700 hover:bg-neutral-900"
                        >
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-950 border border-neutral-800 group-hover:border-neutral-700 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-white">{feature.title}</h3>
                            <p className="text-neutral-400 leading-relaxed">
                                {feature.description}
                            </p>

                            {/* Hover Effect */}
                            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
