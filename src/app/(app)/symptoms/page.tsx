import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { SymptomCheckerClient } from "@/components/wellness/symptom-checker-client";

export default function SymptomCheckerPage() {
  return (
    <div className="container mx-auto max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Symptom Checker</CardTitle>
          <CardDescription>
            Describe your symptoms in the text box below. Our AI assistant will provide
            some general information. This is not a medical diagnosis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SymptomCheckerClient />
        </CardContent>
      </Card>
    </div>
  );
}
