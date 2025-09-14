'use client';
import { useUserProfile } from '@/lib/hooks';
import type { UserProfile } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Download, Trash2, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

const profileSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().min(12, { message: 'You must be at least 12 years old.' }).max(100),
  weightKg: z.coerce.number().optional(),
  heightCm: z.coerce.number().optional(),
  lifestyle: z.object({
    dietType: z.enum(['omnivore', 'vegetarian', 'vegan', 'other']),
    activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active']),
    sleepHours: z.coerce.number().min(4).max(12),
  }),
});

type FormValues = z.infer<typeof profileSchema>;

export default function SettingsPage() {
    const { profile, saveProfile, clearProfile } = useUserProfile();
    const { toast } = useToast();
    const router = useRouter();

    const form = useForm<FormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: profile?.name,
            age: profile?.age,
            weightKg: profile?.weightKg,
            heightCm: profile?.heightCm,
            lifestyle: profile?.lifestyle,
        },
    });

    const onSubmit: SubmitHandler<FormValues> = (data) => {
        if (!profile) return;
        const updatedProfile: UserProfile = {
            ...profile,
            ...data,
            lifestyle: { ...profile.lifestyle, ...data.lifestyle },
        };
        saveProfile(updatedProfile);
        toast({
            title: 'Profile Saved',
            description: 'Your information has been updated.',
        });
    };

    const handleExport = () => {
        const data: { [key: string]: any } = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('wf_')) {
                data[key] = JSON.parse(localStorage.getItem(key)!);
            }
        }
        const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
        const link = document.createElement('a');
        link.href = jsonString;
        link.download = 'wellnessflow_data.json';
        link.click();
    };

    const handleClear = () => {
        if (window.confirm('Are you sure you want to clear all your data? This cannot be undone.')) {
            const keysToRemove: string[] = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith('wf_')) {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach(key => localStorage.removeItem(key));
            clearProfile();
            toast({
                title: 'Data Cleared',
                description: 'All your local data has been removed.',
            });
            router.push('/onboarding');
        }
    };

    return (
        <div className="container mx-auto max-w-2xl space-y-8">
             <div className="flex items-center gap-4">
                <User className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Settings</h1>
                    <p className="text-muted-foreground">Manage your profile and data.</p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Edit Profile</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="name" render={({ field }) => (
                                    <FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="age" render={({ field }) => (
                                    <FormItem><FormLabel>Age</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="weightKg" render={({ field }) => (
                                    <FormItem><FormLabel>Weight (kg)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="heightCm" render={({ field }) => (
                                    <FormItem><FormLabel>Height (cm)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                                <FormField control={form.control} name="lifestyle.activityLevel" render={({ field }) => (
                                    <FormItem><FormLabel>Activity Level</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl><SelectContent>
                                        <SelectItem value="sedentary">Sedentary</SelectItem>
                                        <SelectItem value="light">Light</SelectItem>
                                        <SelectItem value="moderate">Moderate</SelectItem>
                                        <SelectItem value="active">Active</SelectItem>
                                    </SelectContent></Select><FormMessage /></FormItem>
                                )} />
                                 <FormField control={form.control} name="lifestyle.sleepHours" render={({ field }) => (
                                    <FormItem><FormLabel>Average Sleep (hours)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                                )} />
                            </div>
                            <Button type="submit">Save Changes</Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Data Management</CardTitle>
                     <CardDescription>Export or clear your locally stored data.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row gap-4">
                    <Button variant="outline" onClick={handleExport}><Download className="mr-2 h-4 w-4"/>Export Data</Button>
                    <Button variant="destructive" onClick={handleClear}><Trash2 className="mr-2 h-4 w-4"/>Clear All Data</Button>
                </CardContent>
            </Card>
        </div>
    );
}
