'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getSymptomAnalysis } from '@/app/(app)/symptoms/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, AlertTriangle, Lightbulb, ListChecks, ShieldAlert } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Analyze Symptoms
    </Button>
  );
}

export function SymptomCheckerClient() {
  const initialState = { message: '', error: undefined, analysis: undefined };
  const [state, formAction] = useFormState(getSymptomAnalysis, initialState);

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-4">
        <Textarea
          name="symptoms"
          placeholder="e.g., 'I have a persistent headache, feel tired, and have had mild cramps for two days...'"
          className="min-h-[120px] text-base"
          required
        />
        <SubmitButton />
        {state.error && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}
      </form>

      {state.analysis && (
        <div className="space-y-4 animate-in fade-in-50 duration-500">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Severity Assessment</CardTitle>
                    <ShieldAlert className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold capitalize">{state.analysis.severity}</div>
                </CardContent>
            </Card>

          <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    <CardTitle>Likely Causes</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {state.analysis.likelyCauses.map((cause, i) => (
                  <li key={i}>{cause}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <ListChecks className="h-5 w-5 text-primary" />
                    <CardTitle>Recommended Actions</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
               <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {state.analysis.recommendedActions.map((action, i) => (
                  <li key={i}>{action}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
