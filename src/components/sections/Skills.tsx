'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const skillCategories = [
    {
        title: 'Frontend',
        skills: [
            'React.js',
            'Next.js',
            'TypeScript',
            'JavaScript (ES6+)',
            'HTML5',
            'CSS3',
            'Tailwind CSS',
            'Material-UI',
            'Redux',
            'Framer Motion',
        ],
    },
    {
        title: 'Backend & Database',
        skills: [
            'Node.js',
            'Express.js',
            'MongoDB',
            'PostgreSQL',
            'GraphQL',
            'REST APIs',
        ],
    },
    {
        title: 'Tools & Testing',
        skills: [
            'Git',
            'Docker',
            'Jest',
            'Cypress',
            'Playwright',
            'Webpack',
            'Vite',
            'Figma',
            'Jira',
        ],
    },
];

export function Skills() {
    return (
        <section id="skills" className="container py-8 md:py-12 lg:py-24">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center mb-10">
                <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-6xl">
                    Skills
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    A comprehensive list of my technical expertise and tools I use.
                </p>
            </div>
            <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
                {skillCategories.map((category, index) => (
                    <Card key={index} className="h-full">
                        <CardHeader>
                            <CardTitle className="text-center">{category.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-wrap justify-center gap-2">
                            {category.skills.map((skill, i) => (
                                <Badge key={i} variant="secondary">
                                    {skill}
                                </Badge>
                            ))}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
