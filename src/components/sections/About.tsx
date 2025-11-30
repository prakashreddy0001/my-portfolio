'use client';

import { Card, CardContent } from '@/components/ui/card';

export function About() {
    return (
        <section id="about" className="container py-8 md:py-12 lg:py-24">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-6xl">
                    About Me
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    I am a dedicated Software Engineer with over 2.5 years of experience specializing in Frontend Development.
                    My passion lies in building scalable, high-performance web applications using modern technologies like React.js, Next.js, and TypeScript.
                </p>
            </div>
            <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3 mt-8">
                <Card>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                        <h3 className="text-2xl font-bold">2.5+</h3>
                        <p className="text-sm text-muted-foreground">Years Experience</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                        <h3 className="text-2xl font-bold">90+</h3>
                        <p className="text-sm text-muted-foreground">Lighthouse Scores</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                        <h3 className="text-2xl font-bold">25%</h3>
                        <p className="text-sm text-muted-foreground">Dev Time Reduction</p>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
