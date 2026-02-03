import { SidebarTrigger } from '@/components/ui/sidebar'
import { User2Icon } from 'lucide-react'
import React from 'react'

// Authentication disabled for local testing
// Original: import { UserButton } from '@clerk/nextjs'

function AppHeader() {
    return (
        <div className='flex justify-between items-center
        w-full p-4 shadow bg-sidebar'>
            <SidebarTrigger />
            {/* Mock user avatar for local testing */}
            <div className='w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white'>
                <User2Icon className='w-4 h-4' />
            </div>
        </div>
    )
}

export default AppHeader