'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useUserProfile } from '@/lib/hooks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import conditions from '@/lib/content/conditions.json';

export default function HomePage() {
  const { profile } = useUserProfile();

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Hello, {profile?.name || 'Guest'}
        </h1>
        <p className="text-muted-foreground">
          How are you feeling today? Let&apos;s take a step towards better well-being.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {conditions.map((condition) => {
          const image = PlaceHolderImages.find((img) => img.id === condition.id);
          return (
            <Link href={`/conditions/${condition.id}`} key={condition.id}>
              <Card className="group h-full transform transition-all hover:-translate-y-1 hover:shadow-lg">
                <CardHeader>
                  {image && (
                     <div className="overflow-hidden rounded-lg">
                        <Image
                            src={image.imageUrl}
                            alt={image.description}
                            width={600}
                            height={400}
                            data-ai-hint={image.imageHint}
                            className="aspect-[3/2] w-full object-cover transition-transform group-hover:scale-105"
                        />
                     </div>
                  )}
                  <CardTitle className="pt-4 text-xl font-headline">{condition.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-2">{condition.brief}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
