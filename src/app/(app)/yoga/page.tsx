import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { YogaCoach } from "@/components/wellness/yoga-coach";
import { Dumbbell } from "lucide-react";

export default function YogaPage() {
    return (
        <div className="container mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <Dumbbell className="h-8 w-8 text-primary" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Yoga Assistant</h1>
                    <p className="text-muted-foreground">Follow along with our guided yoga sessions.</p>
                </div>
            </div>
            
            <Card>
                <CardContent className="p-2 md:p-4">
                    <YogaCoach />
                </CardContent>
            </Card>
        </div>
    )
}
