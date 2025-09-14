'use client';
import { useState } from 'react';
import { useUserProfile } from '@/lib/hooks';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Phone, ShieldAlert } from 'lucide-react';
import emergencyContacts from '@/lib/content/emergency-contacts.json';

export default function EmergencyPage() {
    const { profile } = useUserProfile();
    const [selectedCountry, setSelectedCountry] = useState(profile?.country || 'USA');

    const contactInfo = emergencyContacts.find(c => c.country === selectedCountry);

    return (
        <div className="container mx-auto max-w-2xl space-y-8">
            <div className="flex items-center gap-4">
                <Phone className="h-8 w-8 text-destructive" />
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Emergency Support</h1>
                    <p className="text-muted-foreground">Quick access to important helplines.</p>
                </div>
            </div>

            <Alert variant="destructive">
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle>Immediate Danger?</AlertTitle>
                <AlertDescription>
                    If you have red-flag symptoms (fainting, chest pain, severe bleeding), call emergency services immediately.
                </AlertDescription>
            </Alert>
            
            <Card>
                <CardHeader>
                    <CardTitle>Select Your Country</CardTitle>
                    <CardDescription>Contact information is specific to the selected country.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Select onValueChange={setSelectedCountry} defaultValue={selectedCountry}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a country" />
                        </SelectTrigger>
                        <SelectContent>
                            {emergencyContacts.map(c => (
                                <SelectItem key={c.country} value={c.country}>{c.country}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            {contactInfo ? (
                <Card>
                    <CardHeader>
                        <CardTitle>{contactInfo.country} Helplines</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <a href={`tel:${contactInfo.emergencyNumber}`} className="block">
                            <Card className="bg-destructive/10 border-destructive hover:bg-destructive/20 transition-colors">
                                <CardContent className="p-4 flex items-center justify-between">
                                    <span className="font-bold">General Emergency</span>
                                    <span className="text-xl font-bold flex items-center gap-2">
                                        <Phone className="h-5 w-5"/>
                                        {contactInfo.emergencyNumber}
                                    </span>
                                </CardContent>
                            </Card>
                        </a>
                        
                        <div className="space-y-2">
                            {contactInfo.helplines.map(helpline => (
                                <a key={helpline.name} href={`tel:${helpline.phone.replace(/\s/g, '')}`} className="block">
                                    <Card className="hover:bg-muted/50 transition-colors">
                                        <CardContent className="p-4 flex items-center justify-between text-sm">
                                            <span>{helpline.name}</span>
                                            <span className="font-semibold flex items-center gap-2">
                                                <Phone className="h-4 w-4 text-muted-foreground"/>
                                                {helpline.phone}
                                            </span>
                                        </CardContent>
                                    </Card>
                                </a>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <p className="text-center text-muted-foreground">Select a country to view helpline information.</p>
            )}
        </div>
    );
}
