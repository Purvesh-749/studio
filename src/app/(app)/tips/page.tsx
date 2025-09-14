'use client';

import { useState, useEffect } from 'react';
import { useLocalStorage } from '@/lib/hooks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Lightbulb, Bell, BellOff } from 'lucide-react';
import tips from '@/lib/content/tips.json';
import type { DailyTipsSeen } from '@/lib/types';

export default function TipsPage() {
    const [tip, setTip] = useState('');
    const [seenTips, setSeenTips] = useLocalStorage<DailyTipsSeen>('wf_dailyTipsSeen', {});
    const [remindersEnabled, setRemindersEnabled] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];
        if (!seenTips[today]) {
            const newTip = tips[Math.floor(Math.random() * tips.length)];
            setTip(newTip);
            // In a real app, you might want to store the tip itself to prevent duplicates
            // For this simple version, just marking the day as seen is enough.
        } else {
            // For demo purposes, show a random tip anyway if one for today has been "seen"
            const newTip = tips[Math.floor(Math.random() * tips.length)];
            setTip(newTip);
        }
    }, [seenTips]);

    const markAsSeen = () => {
        const today = new Date().toISOString().split('T')[0];
        setSeenTips(prev => ({ ...prev, [today]: true }));
        // Get a new tip for demo purposes
        const newTip = tips[Math.floor(Math.random() * tips.length)];
        setTip(newTip);
    };
    
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (remindersEnabled) {
            toast({
                title: 'Hydration Reminders Enabled',
                description: 'You\'ll get a reminder every 2 hours.',
            });
            interval = setInterval(() => {
                toast({
                    title: '💧 Time to Hydrate!',
                    description: 'Take a moment to drink some water.',
                });
            }, 2 * 60 * 60 * 1000); // 2 hours
        } else {
            toast({
                title: 'Hydration Reminders Disabled',
            });
        }
        return () => clearInterval(interval);
    }, [remindersEnabled, toast]);

    return (
        <div className="container mx-auto max-w-2xl space-y-8">
            <div className="flex items-center gap-4">
                <Lightbulb className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Tip of the Day</h1>
                    <p className="text-muted-foreground">A small step towards a healthier you.</p>
                </div>
            </div>

            <Card className="text-center">
                <CardHeader>
                    <CardTitle>Today&apos;s Wellness Tip</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-lg italic text-foreground/80">&quot;{tip}&quot;</p>
                    <Button onClick={markAsSeen}>Get a New Tip</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>In-App Reminders</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <Label htmlFor="reminders" className="text-base flex items-center gap-2">
                                {remindersEnabled ? <Bell className="h-4 w-4"/> : <BellOff className="h-4 w-4"/>}
                                Hydration Reminder
                            </Label>
                            <p className="text-sm text-muted-foreground">
                                Receive a toast notification to drink water every 2 hours.
                            </p>
                        </div>
                        <Switch
                            id="reminders"
                            checked={remindersEnabled}
                            onCheckedChange={setRemindersEnabled}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
