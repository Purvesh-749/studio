'use client';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useLocalStorage } from 'usehooks-ts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import allConditions from '@/lib/content/conditions.json';
import type { TriageResult } from '@/lib/types';
import { BarChart, HeartPulse, FileText, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function TriagePage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug;
    const condition = allConditions.find(c => c.id === slug);
    
    const [answers, setAnswers] = useState<{[key: string]: 'yes' | 'no'}>({});
    const [result, setResult] = useState<TriageResult | null>(null);
    const [triageHistory, setTriageHistory] = useLocalStorage<TriageResult[]>('wf_triageResults', []);

    const handleAnswerChange = (questionId: string, value: 'yes' | 'no') => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    };

    const handleSubmit = () => {
        const score = Object.values(answers).filter(v => v === 'yes').length;
        let level: 'mild' | 'moderate' | 'severe';
        let suggestions: string[] = [];

        if (score <= 2) {
            level = 'mild';
            suggestions = ["Continue monitoring your symptoms.", "Focus on lifestyle tips and home remedies.", "Consider gentle yoga poses."];
        } else if (score <= 4) {
            level = 'moderate';
            suggestions = ["Pay close attention to changes in your symptoms.", "Implement lifestyle changes consistently.", "It may be beneficial to discuss these symptoms with a healthcare provider."];
        } else {
            level = 'severe';
            suggestions = ["It is strongly recommended to consult a healthcare professional.", "Avoid self-medicating and seek a proper diagnosis.", "Please review the red flags and emergency contact information."];
        }

        const newResult: TriageResult = {
            id: `triage_${Date.now()}`,
            area: condition!.id,
            score,
            level,
            suggestions,
            timestampISO: new Date().toISOString(),
        };

        setResult(newResult);
        setTriageHistory([...triageHistory, newResult]);
    };
    
    if (!condition || !condition.assessmentQuestions) {
        return <div className="text-center">Assessment not available for this condition.</div>;
    }

    const allQuestionsAnswered = Object.keys(answers).length === condition.assessmentQuestions.length;

    if (result) {
        return (
            <div className="container mx-auto max-w-2xl space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><CheckCircle className="h-6 w-6 text-primary"/> Assessment Complete</CardTitle>
                        <CardDescription>Based on your responses, here is a summary.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="text-center">
                            <p className="text-sm text-muted-foreground">Your score indicates a</p>
                            <p className="text-3xl font-bold capitalize">{result.level} level of symptoms.</p>
                        </div>
                        <Card>
                             <CardHeader>
                                <CardTitle className="text-lg">Suggestions</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="list-disc pl-5 text-sm space-y-2">
                                    {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                                </ul>
                            </CardContent>
                        </Card>

                        <div className="flex gap-4 pt-4">
                            <Button onClick={() => setResult(null)} variant="outline">Retake Assessment</Button>
                            <Button asChild><Link href="/home">Back to Home</Link></Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="container mx-auto max-w-2xl space-y-6">
            <div className="flex items-center gap-4">
                <FileText className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">{condition.name} Self-Assessment</h1>
                    <p className="text-muted-foreground">Answer the following questions to get a general idea of your symptom severity.</p>
                </div>
            </div>
            
            <Card>
                <CardContent className="p-6 space-y-6">
                    {condition.assessmentQuestions.map((q, index) => (
                        <div key={q.id} className="p-4 border rounded-lg">
                            <p className="font-semibold mb-3">{index + 1}. {q.text}</p>
                            <RadioGroup onValueChange={(value: 'yes' | 'no') => handleAnswerChange(q.id, value)} className="flex gap-4">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="yes" id={`${q.id}-yes`} />
                                    <Label htmlFor={`${q.id}-yes`}>Yes</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="no" id={`${q.id}-no`} />
                                    <Label htmlFor={`${q.id}-no`}>No</Label>
                                </div>
                            </RadioGroup>
                        </div>
                    ))}
                    <Button onClick={handleSubmit} disabled={!allQuestionsAnswered} className="w-full">
                        See Results
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
