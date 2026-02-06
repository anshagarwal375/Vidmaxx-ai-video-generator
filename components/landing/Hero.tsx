import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative overflow-hidden pt-32 pb-16 md:pt-48 md:pb-32">
            {/* Background Gradients */}
            <div className="absolute inset-0 -z-10 bg-neutral-950">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
                    <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-purple-500/20 rounded-full blur-[128px]" />
                    <div className="absolute top-[30%] right-[10%] w-96 h-96 bg-blue-500/20 rounded-full blur-[128px]" />
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center">
                    <div className="inline-flex items-center rounded-full border border-neutral-800 bg-neutral-900/50 px-3 py-1 text-sm font-medium text-neutral-300 backdrop-blur-sm mb-8">
                        <span className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                        <span>Now available in public beta</span>
                    </div>

                    <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl mb-6">
                        Create Viral Shorts <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                            with AI in Seconds
                        </span>
                    </h1>

                    <p className="max-w-2xl text-lg text-neutral-400 md:text-xl mb-10">
                        VidMaxx automatically generates, edits, and schedules your short-form content to YouTube Shorts, Instagram Reels, and TikTok.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Button size="lg" className="h-12 px-8 text-base bg-white text-black hover:bg-neutral-200">
                            Start Creating for Free
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                        <Button size="lg" variant="outline" className="h-12 px-8 text-base border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:text-white">
                            <PlayCircle className="ml-2 h-4 w-4" />
                            View Demo
                        </Button>
                    </div>

                    <div className="mt-20 relative w-full max-w-5xl">
                        {/* Abstract UI Representation */}
                        <div className="relative rounded-2xl border border-neutral-800 bg-neutral-900/50 p-2 backdrop-blur-sm shadow-2xl">
                            <div className="aspect-video w-full rounded-xl bg-neutral-950 overflow-hidden border border-neutral-800 relative group">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-neutral-600 font-medium">App Dashboard Preview</span>
                                </div>
                                {/* Overlay Gradient on Hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                        </div>
                        {/* Decorative elements behind the image */}
                        <div className="absolute -inset-x-20 top-0 bg-gradient-to-b from-neutral-950 to-transparent h-40 z-10" />
                        <div className="absolute -inset-x-10 bottom-0 bg-gradient-to-t from-neutral-950 to-transparent h-20 z-10" />
                    </div>
                </div>
            </div>
        </section>
    );
}
