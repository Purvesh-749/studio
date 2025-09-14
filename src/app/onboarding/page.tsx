'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useUserProfile } from '@/lib/hooks';
import type { UserProfile } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const profileSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().min(12, { message: 'You must be at least 12 years old.' }).max(100),
  lifestyle: z.object({
    dietType: z.enum(['omnivore', 'vegetarian', 'vegan', 'other']),
    activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active']),
  }),
});

type FormValues = z.infer<typeof profileSchema>;

const defaultValues: Partial<UserProfile> = {
  name: '',
  age: 18,
  lifestyle: {
    dietType: 'omnivore',
    activityLevel: 'light',
    sleepHours: 8,
  },
  cycle: {},
  goals: [],
};

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { saveProfile } = useUserProfile();

  const form = useForm<FormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
        name: '',
        age: 18,
        lifestyle: {
            dietType: 'omnivore',
            activityLevel: 'light',
        },
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    const fullProfile: UserProfile = {
      ...defaultValues,
      ...data,
      lifestyle: {
        ...defaultValues.lifestyle!,
        ...data.lifestyle,
      },
      cycle: defaultValues.cycle!,
      goals: defaultValues.goals!,
    };
    saveProfile(fullProfile);
    router.push('/home');
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome to WellnessFlow Lite</CardTitle>
          <CardDescription>Let&apos;s set up your profile to personalize your experience.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What should we call you?</FormLabel>
                        <FormControl>
                          <Input placeholder="Your Name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How old are you?</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Your Age" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                    <FormField
                        control={form.control}
                        name="lifestyle.dietType"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>What is your diet like?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Select your diet type" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="omnivore">Omnivore</SelectItem>
                                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                                <SelectItem value="vegan">Vegan</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="lifestyle.activityLevel"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>How active are you?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Select your activity level" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                                <SelectItem value="light">Lightly Active (light exercise/sports 1-3 days/week)</SelectItem>
                                <SelectItem value="moderate">Moderately Active (moderate exercise/sports 3-5 days/week)</SelectItem>
                                <SelectItem value="active">Very Active (hard exercise/sports 6-7 days a week)</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
              )}
              
              <div className="flex justify-between pt-4">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={prevStep}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Previous
                  </Button>
                ) : <div />}

                {step < 2 ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="submit">
                    Finish & Get Started
                  </Button>
                )}
              </div>
              <p className="px-8 text-center text-sm text-muted-foreground">
                Demo mode: Your data is stored locally on your device and is not sent to any server.
              </p>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
