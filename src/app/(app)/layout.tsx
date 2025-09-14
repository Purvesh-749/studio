'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUserProfile } from '@/lib/hooks';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
} from '@/components/ui/sidebar';
import { MainNav } from '@/components/layout/main-nav';
import { Header } from '@/components/layout/header';
import { Logo } from '@/components/icons';
import { Separator } from '@/components/ui/separator';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { profile, isLoading } = useUserProfile();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !isLoading && !profile) {
      router.replace('/onboarding');
    }
  }, [profile, isLoading, router, isClient]);

  if (!isClient || isLoading || !profile) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <MainNav />
        </SidebarContent>
        <SidebarFooter>
          <Separator className="my-2" />
          <div className="p-2 text-center text-xs text-sidebar-foreground/60">
            <p>Guest Mode</p>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {children}
          <footer className="mt-8 text-center text-xs text-muted-foreground">
            <p>
              WellnessFlow provides general wellness information and is not a substitute for professional medical advice.
            </p>
            <p>
              Seek professional care for diagnosis/treatment.
            </p>
          </footer>
        </main>
      </SidebarInset>
    </div>
  );
}
