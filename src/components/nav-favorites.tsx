'use client';

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { getInitials } from '@/lib/utils';

interface FavoriteItem {
  name: string;
  address: string;
  faviconUrl: string | null;
}

export function NavFavorites({ favorites }: { favorites: FavoriteItem[] }) {
  if (favorites.length === 0) return null;

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Favorites</SidebarGroupLabel>
      <SidebarMenu>
        {favorites.map((item) => (
          <SidebarMenuItem key={item.address}>
            <SidebarMenuButton asChild tooltip={item.name}>
              <Link href={`/app/inbox?q=${encodeURIComponent(`from:${item.address}`)}`} title={item.name}>
                <Avatar className="size-4 rounded-sm">
                  <AvatarImage src={item.faviconUrl || undefined} alt="" />
                  <AvatarFallback className="rounded-sm text-[8px]">{getInitials(item.name)}</AvatarFallback>
                </Avatar>
                <span className="truncate">{item.name}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
