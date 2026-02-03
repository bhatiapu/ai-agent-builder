"use client"
import React, { useCallback, useContext, useEffect, useState } from 'react'
import Header from '../_components/Header'
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, Background, MiniMap, Controls, Panel, useOnSelectionChange, OnSelectionChangeParams } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import StartNode from '../_customNodes/StartNode';
import AgentNode from '../_customNodes/AgentNode';
import AgentToolsPanel from '../_components/AgentToolsPanel';
import { WorkflowContext } from '@/context/WorkflowContext';
import { useParams } from 'next/navigation';
import { Agent, nodeTypes } from '@/types/AgentType';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';
import { toast } from 'sonner';

import SettingPanel from '../_components/SettingPanel';
import PublishCodeDialog from './preview/_components/PublishCodeDialog';

// Authentication disabled for local testing
// Original: import { useConvex, useMutation } from 'convex/react';
// Original: import { api } from '@/convex/_generated/api';

function AgentBuilder() {
    const [nodes, setNodes] = useState([]);
    const [edges, setEdges] = useState([]);
    const { agentId } = useParams();
    const { addedNodes, setAddedNodes, nodeEdges, setNodeEdges, selectedNode, setSelectedNode } = useContext(WorkflowContext)
    const [agentDetail, setAgentDetail] = useState<Agent>();
    const [openDialog, setOpenDialog] = useState(false);



    useEffect(() => {
        GetAgentDetail();
    }, [])

    const GetAgentDetail = async () => {
        // Mock: Create empty agent for local testing
        const mockAgent: Agent = {
            _id: 'mock-agent-id' as any,
            agentId: agentId as string,
            name: 'Demo Agent',
            published: false,
            userId: 'mock-user-id' as any,
            nodes: addedNodes || [],
            edges: []
        };
        setAgentDetail(mockAgent);
    }

    useEffect(() => {
        if (agentDetail?.nodes || agentDetail?.edges) {
            setNodes(agentDetail?.nodes);
            setEdges(agentDetail?.edges);
            setAddedNodes(agentDetail?.nodes)
            setNodeEdges(agentDetail?.edges)
        }

    }, [agentDetail])

    useEffect(() => {
        addedNodes && setNodes(addedNodes);
    }, [addedNodes])

    useEffect(() => {
        edges && setNodeEdges(edges);
    }, [edges])

    const SaveNodesAndEdges = async () => {
        console.log('Saving nodes and edges (local mode):', { addedNodes, nodeEdges });
        // Mock: In local mode, just show success toast - real persistence requires Convex
        toast.success('Saved! (Local mode - changes persist until page reload)')
    }

    const onNodesChange = useCallback(
        (changes: any) => setNodes((nodesSnapshot) => {
            console.log(nodesSnapshot)
            const updated = applyNodeChanges(changes, nodesSnapshot ?? [])
            console.log(updated)
            setAddedNodes(updated);
            return updated
        }
        ),
        [setAddedNodes],
    );
    const onEdgesChange = useCallback(
        (changes: any) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
        [],
    );
    const onConnect = useCallback(
        //@ts-ignore
        (params: any) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
        [],
    );

    const onNodeSelect = useCallback(({ nodes, edges }: OnSelectionChangeParams) => {
        setSelectedNode(nodes[0]);
        console.log(nodes[0])
    }, [])

    useOnSelectionChange({
        onChange: onNodeSelect
    })


    return (
        <div>
            <Header agentDetail={agentDetail}
                onPublish={() => setOpenDialog(true)}
            />
            <div style={{ width: '100vw', height: '90vh' }}>
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    fitView
                    nodeTypes={nodeTypes}
                >
                    <MiniMap />
                    <Controls />
                    {/* @ts-ignore  */}
                    <Background variant='dots' gap={12} size={1} />
                    <Panel position='top-left'>
                        <AgentToolsPanel />
                    </Panel>
                    <Panel position='top-right'>
                        <SettingPanel />
                    </Panel>
                    <Panel position='bottom-center'>
                        <Button onClick={SaveNodesAndEdges}> <Save /> Save</Button>
                    </Panel>
                </ReactFlow>
            </div>
            <PublishCodeDialog openDialog={openDialog} setOpenDialog={setOpenDialog} />

        </div>
    )
}

export default AgentBuilder