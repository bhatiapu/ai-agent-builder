"use client"
import React, { useContext, useEffect, useState } from 'react'
import Header from '../../_components/Header'
import { useParams } from 'next/navigation';
import { Agent, nodeTypes } from '@/types/AgentType';
import { Background, Edge, ReactFlow, Node } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { RefreshCcwIcon, Send } from 'lucide-react';
import ChatUi from './_components/ChatUi';
import PublishCodeDialog from './_components/PublishCodeDialog';
import { WorkflowContext } from '@/context/WorkflowContext';
import { v4 as uuidv4 } from 'uuid';

// Authentication disabled for local testing
// Original: import { useConvex, useMutation } from 'convex/react';
// Original: import { api } from '@/convex/_generated/api';
// Original: import { set } from 'date-fns';

function PreviewAgent() {

    const { agentId } = useParams();
    const { addedNodes, nodeEdges } = useContext(WorkflowContext);
    const [agentDetail, setAgentDetail] = React.useState<Agent>();
    const [flowConfig, setFlowConfig] = React.useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [conversationId, setConversationId] = useState<string | null>(null);
    const [openDialog, setOpenDialog] = useState(false);

    useEffect(() => {
        GetAgentDetail();
    }, [])

    const GetAgentDetail = async () => {
        // Mock: Create agent from context for local testing
        const mockAgent: Agent = {
            _id: 'mock-agent-id' as any,
            agentId: agentId as string,
            name: 'Demo Agent',
            published: false,
            userId: 'mock-user-id' as any,
            nodes: addedNodes || [],
            edges: nodeEdges || []
        };
        setAgentDetail(mockAgent);

        // Generate mock conversation ID
        setConversationId(uuidv4());
    }


    useEffect(() => {
        if (agentDetail) {
            GenerateWorkflow();
        }
    }, [agentDetail])

    const GenerateWorkflow = () => {
        // 🧩 Build Edge Map (for quick lookup)
        const edgeMap = agentDetail?.edges?.reduce((acc: any, edge: any) => {
            if (!acc[edge.source]) acc[edge.source] = [];
            acc[edge.source].push(edge);
            return acc;
        }, {});

        // 🔄 Build Flow Configuration
        const flow = agentDetail?.nodes?.map((node: any) => {
            const connectedEdges = edgeMap[node.id] || [];
            let next: any = null;

            switch (node.type) {
                // 🧭 Conditional branching
                case "IfElseNode": {
                    const ifEdge = connectedEdges.find((e: any) => e.sourceHandle === "if");
                    const elseEdge = connectedEdges.find((e: any) => e.sourceHandle === "else");

                    next = {
                        if: ifEdge?.target || null,
                        else: elseEdge?.target || null,
                    };
                    break;
                }

                // 🧠 Agent or AI Node
                case "AgentNode": {
                    if (connectedEdges.length === 1) {
                        next = connectedEdges[0].target;
                    } else if (connectedEdges.length > 1) {
                        next = connectedEdges.map((e: any) => e.target);
                    }
                    break;
                }

                // 🔗 API Call Node
                case "ApiNode": {
                    if (connectedEdges.length === 1) {
                        next = connectedEdges[0].target;
                    }
                    break;
                }

                // ✅ User Approval Node (manual checkpoint)
                case "UserApprovalNode": {
                    if (connectedEdges.length === 1) {
                        next = connectedEdges[0].target;
                    }
                    break;
                }

                // 🚀 Start Node
                case "StartNode": {
                    if (connectedEdges.length === 1) {
                        next = connectedEdges[0].target;
                    }
                    break;
                }

                // 🏁 End Node
                case "EndNode": {
                    next = null; // No next node
                    break;
                }

                // 🔧 Default handling
                default: {
                    if (connectedEdges.length === 1) {
                        next = connectedEdges[0].target;
                    } else if (connectedEdges.length > 1) {
                        next = connectedEdges.map((e: any) => e.target);
                    }
                    break;
                }
            }

            return {
                id: node.id,
                type: node.type,
                label: node.data?.label || node.type,
                settings: node.data?.settings || {},
                next,
            };
        });

        // 🎯 Identify Start Node
        const startNode = agentDetail?.nodes?.find((n: any) => n.type === "StartNode");

        // 🧱 Final Config
        const config = {
            startNode: startNode?.id || null,
            flow,
        };

        setFlowConfig(config)

        console.log("✅ Generated Workflow Config:", JSON.stringify(config));
        // setConfig(config);

    }


    const GenerateAgentToolConfig = async () => {
        setLoading(true);
        try {
            const result = await axios.post('/api/generate-agent-tool-config', {
                jsonConfig: flowConfig
            })

            console.log(result.data);
            // Mock: Update agent detail locally
            setAgentDetail(prev => prev ? { ...prev, agentToolConfig: result.data } : prev);
        } catch (error) {
            console.log('API call failed (expected in local mode without OpenAI key):', error);
            // Mock: Set a placeholder config for demo
            setAgentDetail(prev => prev ? { ...prev, agentToolConfig: { demo: true } } : prev);
        }
        setLoading(false);
    }


    const OnPublish = () => {
        setOpenDialog(true);
    }




    return (
        <div>
            <Header previewHeader={true}
                agentDetail={agentDetail}
                onPublish={OnPublish}
            />
            <div className='grid grid-cols-3 h-[90vh]'>
                <div className='col-span-2 p-5 border rounded-2xl m-5'>
                    <h2>Preview</h2>
                    <div style={{ width: '100%', height: '80vh', backgroundColor: '#f8f8f8', borderRadius: 20 }}>
                        <ReactFlow
                            nodes={agentDetail?.nodes || []}
                            edges={agentDetail?.edges || []}
                            fitView
                            nodeTypes={nodeTypes}
                            draggable={false}
                        >
                            {/* @ts-ignore */}
                            {/* <Background variant='dots' gap={12} size={1} /> */}

                        </ReactFlow>
                    </div>
                </div>
                <div className='col-span-1 border rounded-2xl m-5'>
                    {!agentDetail?.agentToolConfig ? <div className='flex items-center justify-center h-full'>

                        <Button onClick={GenerateAgentToolConfig}

                            disabled={loading}
                        > <RefreshCcwIcon className={`${loading && 'animate-spin'}`} /> Reboot Agent</Button>
                    </div> :
                        <ChatUi GenerateAgentToolConfig={GenerateAgentToolConfig}
                            loading={loading}
                            agentDetail={agentDetail}
                            conversationId={conversationId}
                        />
                    }


                </div>
            </div>

            <PublishCodeDialog openDialog={openDialog} setOpenDialog={setOpenDialog} />
        </div>
    )
}

export default PreviewAgent