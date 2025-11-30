'use client';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projects = [
    {
        title: 'Performance Optimization Suite',
        description:
            'A comprehensive optimization initiative for a high-traffic web application.',
        tags: ['Next.js', 'React', 'Performance', 'Lighthouse'],
        achievements: [
            'Achieved 20% page load speed improvement via SSR and Code Splitting.',
            'Reduced data fetch time by 30% using optimized GraphQL queries.',
            'Attained 90+ Lighthouse performance scores consistently.',
        ],
    },
    {
        title: 'Reusable Component Library',
        description:
            'A centralized UI component library to standardize design and accelerate development.',
        tags: ['React', 'TypeScript', 'Storybook', 'Tailwind CSS'],
        achievements: [
            'Reduced development time by 25% across multiple projects.',
            'Ensured consistent WCAG compliance and accessibility standards.',
            'Facilitated easier maintenance and updates for UI elements.',
        ],
    },
    {
        title: 'E-commerce Platform Migration',
        description:
            'Led the frontend migration of a legacy e-commerce platform to a modern stack.',
        tags: ['Next.js', 'Redux', 'Stripe', 'PostgreSQL'],
        achievements: [
            'Implemented responsive design for mobile-first experience.',
            'Integrated secure payment gateways and user authentication.',
            'Improved SEO rankings through semantic HTML and metadata optimization.',
        ],
    },
];

export function Projects() {
    return (
        <section id="projects" className="container py-8 md:py-12 lg:py-24 bg-slate-50">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center mb-10">
                <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-6xl">
                    Key Projects
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    Highlights of my technical contributions and project work.
                </p>
            </div>
            <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] lg:grid-cols-3">
                {projects.map((project, index) => (
                    <Card key={index} className="flex flex-col h-full">
                        <CardHeader>
                            <CardTitle>{project.title}</CardTitle>
                            <CardDescription>{project.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col justify-between">
                            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground mb-4">
                                {project.achievements.map((achievement, i) => (
                                    <li key={i}>{achievement}</li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map((tag, i) => (
                                    <Badge key={i} variant="outline">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
