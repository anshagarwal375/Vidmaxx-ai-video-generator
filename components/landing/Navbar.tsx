import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Video } from "lucide-react";

export function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Video className="h-5 w-5 fill-current" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">
                        VidMaxx
                    </span>
                </Link>
                <nav className="hidden gap-6 md:flex">
                    <Link
                        href="#features"
                        className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
                    >
                        Features
                    </Link>
                    <Link
                        href="#how-it-works"
                        className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
                    >
                        How it Works
                    </Link>
                    <Link
                        href="#"
                        className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
                    >
                        Pricing
                    </Link>
                    <Link
                        href="#"
                        className="text-sm font-medium text-neutral-400 transition-colors hover:text-white"
                    >
                        About
                    </Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link
                        href="#"
                        className="hidden text-sm font-medium text-neutral-400 transition-colors hover:text-white md:block"
                    >
                        Sign In
                    </Link>
                    <Button className="bg-white text-black hover:bg-neutral-200">
                        Get Started
                    </Button>
                </div>
            </div>
        </header>
    );
}
