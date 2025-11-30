'use client';

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const experiences = [
    {
        company: 'NCompas Business Solutions Inc.',
        title: 'Software Engineer',
        period: 'December 2023 - Present',
        description: 'Spearheading frontend development initiatives and mentoring junior developers.',
        achievements: [
            'Improved page load speed by 20% through Server-Side Rendering and Code Splitting.',
            'Reduced development time by 25% by creating a reusable component library.',
            'Optimized GraphQL queries resulting in a 30% reduction in data fetch time.',
            'Maintained 95% test coverage using Jest and Cypress.',
        ],
    },
    {
        company: 'NCompas Business Solutions Inc.',
        title: 'Associate Engineer',
        period: 'April 2023 - December 2023',
        description: 'Contributed to full-stack development and assisted in architectural decisions.',
        achievements: [
            'Promoted to Software Engineer within 9 months due to exceptional performance.',
            'Collaborated in an Agile environment to deliver features on time.',
            'Implemented responsive designs ensuring cross-browser compatibility.',
        ],
    },
    {
        company: 'Wipro',
        title: 'Elite Internship',
        period: 'March 2022 - May 2022',
        description: 'Focused on Product Testing Fundamentals and Quality Assurance.',
        achievements: [
            'Gained solid foundation in software testing methodologies.',
            'Participated in product testing cycles and bug reporting.',
        ],
    },
];

export function Experience() {
    return (
        <section id="experience" className="container py-8 md:py-12 lg:py-24 bg-slate-50">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center mb-10">
                <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-6xl">
                    Experience
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    My professional journey and key achievements in the industry.
                </p>
            </div>
            <div className="mx-auto max-w-[58rem] flex flex-col gap-6">
                {experiences.map((exp, index) => (
                    <Card key={index} className="w-full">
                        <CardHeader>
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                <div>
                                    <CardTitle className="text-xl">{exp.title}</CardTitle>
                                    <CardDescription className="text-base font-medium text-primary">
                                        {exp.company}
                                    </CardDescription>
                                </div>
                                <Badge variant="secondary" className="w-fit">
                                    {exp.period}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4 text-muted-foreground">{exp.description}</p>
                            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                                {exp.achievements.map((achievement, i) => (
                                    <li key={i}>{achievement}</li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
