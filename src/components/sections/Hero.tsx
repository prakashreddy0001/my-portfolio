'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';

export function Hero() {
    return (
        <section className="container flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center space-y-8 py-10 text-center md:py-20 lg:py-32">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
            >
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    Hi, I&apos;m <span className="text-primary">Sai Prakash Reddy</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-lg text-muted-foreground sm:text-xl">
                    Software Engineer & Frontend Specialist with 2.5+ years of experience building performant, accessible, and beautiful web applications.
                </p>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col gap-4 sm:flex-row"
            >
                <Button asChild size="lg" className="gap-2">
                    <Link href="#projects">
                        View My Work <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="gap-2">
                    <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                        Download Resume <Download className="h-4 w-4" />
                    </Link>
                </Button>
            </motion.div>
        </section>
    );
}
