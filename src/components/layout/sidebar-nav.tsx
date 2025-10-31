'use client';

import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  BrainCircuit,
  FileText,
  Database,
  Settings,
} from 'lucide-react';
import Link from 'next/link';

const navItems = [
  {
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    tooltip: 'Dashboard'
  },
  {
    href: '/method-optimization',
    icon: BrainCircuit,
    label: 'Method Optimization',
    tooltip: 'AI Method Optimization'
  },
  {
    href: '/reports',
    icon: FileText,
    label: 'Reports',
    tooltip: 'Reports'
  },
  {
    href: '/data-storage',
    icon: Database,
    label: 'Data Storage',
    tooltip: 'Data Storage'
  },
  {
    href: '/settings',
    icon: Settings,
    label: 'Settings',
    tooltip: 'Settings'
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname.startsWith(item.href)}
            tooltip={item.tooltip}
          >
            <Link href={item.href}>
              <item.icon />
              <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
