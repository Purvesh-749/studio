'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  Home,
  HeartPulse,
  Bot,
  Dumbbell,
  Utensils,
  Lightbulb,
  Phone,
  Settings,
} from 'lucide-react';

const links = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/symptoms', label: 'Symptom Checker', icon: Bot },
  {
    href: '/conditions/menstruation',
    label: 'Conditions',
    icon: HeartPulse,
  },
  { href: '/yoga', label: 'Yoga', icon: Dumbbell },
  { href: '/nutrition', label: 'Nutrition', icon: Utensils },
  { href: '/tips', label: 'Daily Tips', icon: Lightbulb },
  { href: '/emergency', label: 'Emergency', icon: Phone },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href} passHref legacyBehavior>
            <SidebarMenuButton
              as="a"
              isActive={pathname.startsWith(link.href)}
              tooltip={link.label}
            >
              <link.icon className="h-5 w-5" />
              <span>{link.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
