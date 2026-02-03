"use client"
import { UserDetailContext } from '@/context/UserDetailContext'
import React, { useContext } from 'react'

// Authentication disabled for local testing
// Original: import { UserProfile } from '@clerk/nextjs'

function Profile() {
    const { userDetail } = useContext(UserDetailContext);

    return (
        <div className='p-10'>
            <h2 className='font-bold text-2xl mb-6'>Profile</h2>
            {/* Mock profile for local testing */}
            <div className='border rounded-lg p-6 max-w-md'>
                <div className='space-y-4'>
                    <div>
                        <label className='text-sm text-gray-500'>Name</label>
                        <p className='font-medium'>{userDetail?.name || 'Demo User'}</p>
                    </div>
                    <div>
                        <label className='text-sm text-gray-500'>Email</label>
                        <p className='font-medium'>{userDetail?.email || 'demo@example.com'}</p>
                    </div>
                    <div>
                        <label className='text-sm text-gray-500'>Tokens</label>
                        <p className='font-medium'>{userDetail?.token || 5000}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile