"use client"
import { UserDetailContext } from '@/context/UserDetailContext';
import { WorkflowContext } from '@/context/WorkflowContext';
import { ReactFlowProvider } from '@xyflow/react';
import React, { useEffect, useState } from 'react'

// Authentication disabled for local testing
// Original: import { useUser } from '@clerk/nextjs';
// Original: import { useMutation } from 'convex/react';
// Original: import { api } from '@/convex/_generated/api';

function Provider({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    // Mock user for local testing (no Clerk/Convex required)
    const [userDetail, setUserDetail] = useState<any>({
        _id: 'mock-user-id-12345',
        name: 'Demo User',
        email: 'demo@example.com',
        token: 5000,
        subscription: 'free'
    });
    const [selectedNode, setSelectedNode] = useState<any>()
    const [addedNodes, setAddedNodes] = useState([{
        id: 'start',
        position: { x: 0, y: 0 },
        data: { label: 'Start' },
        type: 'StartNode'
    }])
    const [nodeEdges, setNodeEdges] = useState([]);

    useEffect(() => {
        // Mock user already set, no need to fetch from Clerk/Convex
        console.log('Running in local mode with mock user:', userDetail);
    }, [])

    return (
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
            <ReactFlowProvider>
                <WorkflowContext.Provider value={{ addedNodes, setAddedNodes, nodeEdges, setNodeEdges, selectedNode, setSelectedNode }}>
                    <div>{children}</div>
                </WorkflowContext.Provider>
            </ReactFlowProvider>
        </UserDetailContext.Provider>
    )
}

export default Provider