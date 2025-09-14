# **App Name**: WellnessFlow Lite

## Core Features:

- Symptom Analysis: Analyze user-described symptoms using a keyword-based NLP tool to provide likely causes, severity assessment, and recommended actions, drawing from a built-in knowledge base.
- Personalized Wellness Recommendations: Provide tailored nutrition and lifestyle advice based on user profile data, condition (menstruation, menopause, etc.), and self-assessment results, pulling from a JSON seed file.
- Guided Yoga Sessions: Enable users to perform yoga with guidance using webcam access (getUserMedia). Provide pose feedback with the help of Mediapipe via CDN. Offer manual hold flow and timer as a fallback, along with accuracy % scoring.
- Self-Assessment Forms: Present self-assessment forms specific to health areas (Menstruation, Menopause, etc.) and calculate a mild/moderate/severe score based on responses. Display associated suggestions.
- Daily Wellness Tips: Show a daily wellness tip sourced from a content JSON, updating each day. Allow users to enable optional in-app hydration reminders. Data is cached for offline availability.
- Emergency Support Directory: Display a directory of emergency contact numbers and women's helplines specific to the user's selected country, sourced from a JSON file. Include quick-action tel: links.
- User Profile Management: Enable users to create and manage their profile (name, age, health data) with localStorage, pre-filling forms from profile data.

## Style Guidelines:

- Background color: Soft off-white (#F8FAF9) to create a clean and calming backdrop.
- Primary color: Sage green (#7C9885) for a natural and soothing feel, promoting wellness and tranquility.
- Accent color: Muted rose (#E8B4B8) as a gentle accent, complementing the green with a touch of warmth and femininity.
- Body and headline font: 'PT Sans', a humanist sans-serif, is used for both headlines and body text, to bring a combination of modern clarity and approachable warmth.
- Use simple line icons with rounded corners to maintain a soft and friendly aesthetic.
- Employ rounded cards with subtle shadows to present content in a gentle, digestible manner.
- Incorporate gentle transitions and feedback animations to enhance user interaction without causing distraction.