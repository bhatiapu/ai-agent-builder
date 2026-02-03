import React from 'react'

// Authentication disabled for local testing
// Original: import { PricingTable } from '@clerk/nextjs'

function Pricing() {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1rem' }}>
            <h2 className='my-10 text-center text-3xl font-bold'>Pricing Plans</h2>
            {/* Mock pricing for local testing */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className='border rounded-lg p-6'>
                    <h3 className='text-xl font-bold'>Free</h3>
                    <p className='text-3xl font-bold mt-2'>$0</p>
                    <ul className='mt-4 space-y-2 text-gray-600'>
                        <li>2 AI Agents</li>
                        <li>Basic Support</li>
                    </ul>
                </div>
                <div className='border rounded-lg p-6 bg-primary/5'>
                    <h3 className='text-xl font-bold'>Unlimited</h3>
                    <p className='text-3xl font-bold mt-2'>$19/mo</p>
                    <ul className='mt-4 space-y-2 text-gray-600'>
                        <li>Unlimited AI Agents</li>
                        <li>Priority Support</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Pricing