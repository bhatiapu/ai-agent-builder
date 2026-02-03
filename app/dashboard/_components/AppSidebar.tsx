"use client"
import React, { useContext, useEffect } from 'react'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "@/components/ui/sidebar"
import Image from 'next/image'
import { Gem, Headphones, LayoutDashboard, User2Icon, WalletCards } from 'lucide-react'
import Link from 'next/link'
import { UserDetailContext } from '@/context/UserDetailContext'
import { Button } from '@/components/ui/button'
import { usePathname } from 'next/navigation'

// Authentication disabled for local testing
// Original: import { useAuth, UserAvatar } from '@clerk/nextjs'
// Original: import { auth } from '@clerk/nextjs/server'
// Original: import { useConvex } from 'convex/react'
// Original: import { api } from '@/convex/_generated/api'
// Original: import { user } from '@openai/agents'

const MenuOptions = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutDashboard
    },
    {
        title: 'AI Agents',
        url: '/dashboard/my-agents',
        icon: Headphones
    },
    {
        title: 'Pricing',
        url: '/dashboard/pricing',
        icon: WalletCards
    },
    {
        title: 'Profile',
        url: '/dashboard/profile',
        icon: User2Icon
    },

]

function AppSidebar() {
    const { open } = useSidebar();
    const { userDetail, setUserDetail } = useContext(UserDetailContext);
    const path = usePathname();
    // Mock: treat as free user for local testing
    const isPaidUser = false;
    const [totalRemianingCredits, setTotalRemainingCredits] = React.useState<number>(2);

    useEffect(() => {
        // Mock credits for local testing
        setTotalRemainingCredits(2);
        setUserDetail((prev: any) => ({ ...prev, remainingCredits: 2 }))
    }, [userDetail?._id])


    return (
        <Sidebar collapsible='icon'>
            <SidebarHeader >
                <div className='flex gap-2 items-center'>
                    <Image src={'/logo.svg'} alt='logo' width={35} height={35} />
                    {open && <h2 className='font-bold text-lg'>Agentify</h2>}
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup >
                    <SidebarGroupLabel>Application</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {MenuOptions.map((menu, index) => (
                                <SidebarMenuItem key={index}>
                                    <SidebarMenuButton asChild size={open ? 'lg' : 'default'}
                                        isActive={path == menu.url}
                                    >
                                        <Link href={menu.url}>
                                            <menu.icon />
                                            <span>{menu.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>

            </SidebarContent>
            <SidebarFooter className='mb-10'>

                {!isPaidUser ?
                    <div>
                        <div className='flex gap-2 items-center'>
                            <Gem />
                            {open && <h2> Remaining Credits:
                                <span className='font-bold'>{totalRemianingCredits}/2</span> </h2>}
                        </div>
                        {open && <Button className='mt-2'>Upgrade to Unlimited</Button>}
                    </div>
                    :
                    open && <div>
                        <h2>You can create unlimted Agents</h2>
                    </div>}
            </SidebarFooter>
        </Sidebar>
    )
}

export default AppSidebar