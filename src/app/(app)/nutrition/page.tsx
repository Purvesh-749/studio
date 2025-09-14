'use client';
import { useUserProfile } from "@/lib/hooks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Utensils, Droplets, Bed } from "lucide-react";
import homeRemedies from '@/lib/content/home-remedies.json';

export default function NutritionPage() {
    const { profile } = useUserProfile();

    const calculateWaterIntake = () => {
        if (profile?.weightKg) {
            const intake = profile.weightKg * 30;
            return Math.min(Math.max(intake, 1500), 3500);
        }
        return 2000;
    };

    const waterIntake = calculateWaterIntake();
    const dietType = profile?.lifestyle.dietType || 'omnivore';

    const nutritionTips = {
        omnivore: ['Lean protein like chicken and fish', 'A variety of colorful vegetables', 'Whole grains like oats and brown rice'],
        vegetarian: ['Lentils, beans, and tofu for protein', 'Leafy greens for iron', 'Fortified plant milks for calcium and B12'],
        vegan: ['Nutritional yeast for B12', 'A wide variety of plant-based proteins', 'Flaxseeds or walnuts for omega-3s'],
        other: ['Focus on whole, unprocessed foods', 'Listen to your body\'s hunger cues', 'Ensure a balanced intake of macronutrients'],
    };

    return (
        <div className="container mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <Utensils className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Nutrition & Lifestyle</h1>
                    <p className="text-muted-foreground">Personalized recommendations for your well-being.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Droplets className="h-5 w-5 text-primary" />
                            Daily Hydration
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">{waterIntake} <span className="text-lg font-normal text-muted-foreground">ml</span></p>
                        <p className="text-sm text-muted-foreground">Suggested daily water intake based on your profile.</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <Utensils className="h-5 w-5 text-primary" />
                            Nutrition Tips
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm font-semibold mb-2 capitalize">{dietType} Diet:</p>
                        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                            {nutritionTips[dietType].map((tip, i) => <li key={i}>{tip}</li>)}
                        </ul>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bed className="h-5 w-5 text-primary" />
                            Sleep & Rest
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                            <li>Aim for {profile?.lifestyle.sleepHours || 8} hours of quality sleep per night.</li>
                            <li>Establish a relaxing bedtime routine.</li>
                            <li>Avoid screens for an hour before bed.</li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>General Home Remedies</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2">
                   {Object.entries(homeRemedies).map(([symptom, remedies]) => (
                       <div key={symptom}>
                           <h3 className="font-semibold capitalize mb-2">{symptom}</h3>
                           <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                               {remedies.slice(0,2).map((remedy, i) => <li key={i}>{remedy}</li>)}
                           </ul>
                       </div>
                   ))}
                </CardContent>
            </Card>
        </div>
    );
}
