'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowRight, HeartPulse, List, Shield, Stethoscope } from 'lucide-react';
import allConditions from '@/lib/content/conditions.json';

export default function ConditionPage() {
    const params = useParams();
    const slug = params.slug;

    const condition = allConditions.find(c => c.id === slug);

    if (!condition) {
        return <div className="text-center">Condition not found.</div>;
    }

    return (
        <div className="container mx-auto max-w-4xl space-y-8">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tight font-headline">{condition.name}</h1>
                <p className="text-lg text-muted-foreground">{condition.brief}</p>
            </div>
            
             <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    <Button asChild>
                        <Link href={`/triage/${condition.id}`}>Take Self-Assessment <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                     <Button asChild variant="outline">
                        <Link href="/yoga">See Yoga Recommendations <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </CardContent>
            </Card>

            <Alert variant="destructive">
                <Shield className="h-4 w-4" />
                <AlertTitle>Red Flags</AlertTitle>
                <AlertDescription>
                    <ul className="list-disc pl-5">
                        {condition.redFlags.map((flag, i) => <li key={i}>{flag}</li>)}
                    </ul>
                </AlertDescription>
            </Alert>
            
            <div className="grid md:grid-cols-2 gap-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Stethoscope className="h-5 w-5 text-primary" /> Causes & Precautions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-semibold mb-1">Common Causes</h3>
                             <ul className="list-disc pl-5 text-sm text-muted-foreground">
                                {condition.causes.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-1">Precautions</h3>
                            <ul className="list-disc pl-5 text-sm text-muted-foreground">
                                {condition.precautions.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><HeartPulse className="h-5 w-5 text-primary" /> Lifestyle & Remedies</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <h3 className="font-semibold mb-1">Lifestyle Tips</h3>
                             <ul className="list-disc pl-5 text-sm text-muted-foreground">
                                {condition.lifestyleTips.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-1">Home Remedies</h3>
                            <ul className="list-disc pl-5 text-sm text-muted-foreground">
                                {condition.homeRemedies.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
