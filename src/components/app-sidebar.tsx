'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Inbox, Newspaper, Rss, Settings2 } from 'lucide-react';

import { NavMain } from '@/components/nav-main';
import { NavFavorites } from '@/components/nav-favorites';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import { NavUser } from './nav-user';
import { useSubscriptions } from '@/app/app/subscriptions/_hooks/use-subscriptions';

const NAV_ITEMS = [
  { title: 'Inbox', url: '/app/inbox', icon: Inbox },
  { title: 'Subscriptions', url: '/app/subscriptions', icon: Rss },
  { title: 'Settings', url: '/app/settings', icon: Settings2 },
];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const { subscriptions } = useSubscriptions();

  const favorites = subscriptions
    .filter((sub) => sub.isFavorite && sub.status !== 'IGNORED_BY_USER')
    .map((sub) => ({
      name: sub.customNameForUser || sub.newsletter.name,
      address: sub.newsletter.address,
      faviconUrl: sub.newsletter.faviconUrl,
    }));

  const navItems = NAV_ITEMS.map((item) => ({ ...item, isActive: pathname.startsWith(item.url) }));

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg">
              <Link href="/app/inbox">
                <span className="bg-primary text-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Newspaper className="size-5" />
                </span>
                <span className="grid flex-1 text-left leading-tight">
                  <span className="truncate text-base font-semibold">Newsy</span>
                  <span className="text-muted-foreground truncate text-xs">Newsletter hub</span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
        <NavFavorites favorites={favorites} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
