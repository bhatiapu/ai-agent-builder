# AI Agent Builder Platform

A visual workflow builder for creating AI agents without coding. Built with Next.js 15, React 19, and ReactFlow.

## Table of Contents

- [Overview](#overview)
- [Quick Start (Local Mode)](#quick-start-local-mode)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [How to Add Components](#how-to-add-components)
- [Full Setup with Backend](#full-setup-with-backend)
- [API Reference](#api-reference)

---

## Overview

AI Agent Builder is a drag-and-drop platform that allows users to create AI-powered agents by visually connecting nodes in a workflow. The platform supports:

- **Agent Nodes**: Configure AI agents with custom instructions
- **API Nodes**: Make HTTP requests to external services
- **If/Else Nodes**: Conditional branching logic
- **While Nodes**: Loop logic
- **User Approval Nodes**: Human-in-the-loop checkpoints
- **Start/End Nodes**: Workflow entry and exit points

## Tech Stack

- **Frontend:** Next.js 15, React 19, Tailwind CSS
- **Visual Workflow:** ReactFlow
- **Backend:** Convex (Serverless Database & Functions)
- **Auth:** Clerk (disabled for local testing)
- **Security:** Arcjet
- **AI:** OpenAI API
- **Deployment:** Convex & Vercel

---

## Quick Start (Local Mode)

Authentication has been disabled for easy local testing. You can run the app without any API keys!

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

The app will be available at **http://localhost:3000**

### Local Mode Features
- Full UI/UX of the agent builder
- Drag and drop workflow creation
- Node configuration
- Dashboard navigation

### Local Mode Limitations
- Data is not persisted (refreshing page resets workflows)
- AI chat functionality requires OpenAI API key
- No user accounts (uses mock user)

---

## Project Structure

```
ai-agent-builder-demo-main/
├── app/                              # Next.js App Router
│   ├── (auth)/                       # Authentication routes
│   │   ├── sign-in/                  # Sign in page
│   │   └── sign-up/                  # Sign up page
│   ├── _components/                  # Landing page components
│   │   ├── Header.tsx                # Landing header
│   │   └── Hero.tsx                  # Landing hero section
│   ├── agent-builder/                # Main builder interface
│   │   ├── [agentId]/               # Dynamic agent workspace
│   │   │   ├── page.tsx             # Builder canvas
│   │   │   └── preview/             # Agent preview & chat
│   │   ├── _components/             # Builder components
│   │   │   ├── Header.tsx           # Builder header
│   │   │   ├── AgentToolsPanel.tsx  # Left panel - tools
│   │   │   └── SettingPanel.tsx     # Right panel - settings
│   │   ├── _customNodes/            # ReactFlow custom nodes
│   │   │   ├── StartNode.tsx
│   │   │   ├── AgentNode.tsx
│   │   │   ├── ApiNode.tsx
│   │   │   ├── IfElseNode.tsx
│   │   │   ├── WhileNode.tsx
│   │   │   ├── UserApprovalNode.tsx
│   │   │   └── EndNode.tsx
│   │   └── _nodeSettings/           # Node configuration panels
│   │       ├── AgentSettings.tsx
│   │       ├── ApiSettings.tsx
│   │       ├── IfElseSettings.tsx
│   │       ├── WhileSettings.tsx
│   │       ├── UserApproval.tsx
│   │       └── EndSettings.tsx
│   ├── dashboard/                    # User dashboard
│   │   ├── page.tsx                 # Dashboard main
│   │   ├── layout.tsx               # Dashboard layout
│   │   ├── my-agents/               # User's agents list
│   │   ├── pricing/                 # Pricing page
│   │   ├── profile/                 # User profile
│   │   └── _components/             # Dashboard components
│   ├── api/                         # API routes
│   │   ├── agent-chat/              # Chat with agents
│   │   ├── agent-sdk/               # SDK endpoint
│   │   └── arcjet/                  # Rate limiting
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Landing page
│   ├── provider.tsx                 # Context providers
│   └── ConvexClientProvider.tsx     # Convex provider
├── components/                       # Shared UI components
│   └── ui/                          # Radix UI components
├── context/                         # React contexts
│   ├── UserDetailContext.tsx        # User state
│   └── WorkflowContext.tsx          # Workflow state
├── convex/                          # Backend (Convex)
│   ├── schema.ts                    # Database schema
│   ├── user.ts                      # User functions
│   ├── agent.ts                     # Agent functions
│   └── conversation.ts              # Conversation functions
├── config/                          # Configuration
│   ├── Arcjet.ts                    # Rate limiting
│   └── OpenAiModel.ts               # OpenAI client
├── hooks/                           # Custom hooks
├── lib/                             # Utilities
├── types/                           # TypeScript types
│   └── AgentType.tsx                # Agent & node types
├── middleware.ts                    # Route middleware
├── package.json                     # Dependencies
└── next.config.ts                   # Next.js config
```

---

## Architecture

### Application Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                         USER JOURNEY                              │
└──────────────────────────────────────────────────────────────────┘
        │
        ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────────────┐
│  Landing Page │───▶│   Dashboard   │───▶│    Agent Builder      │
│      (/)      │    │  (/dashboard) │    │ (/agent-builder/[id]) │
└───────────────┘    └───────────────┘    └───────────────────────┘
                            │                        │
                            │                        ▼
                            │              ┌───────────────────────┐
                            │              │   Preview & Chat      │
                            │              │ (/agent-builder/.../  │
                            │              │        preview)       │
                            │              └───────────────────────┘
                            ▼
                    ┌───────────────┐
                    │  My Agents    │
                    │  (list view)  │
                    └───────────────┘
```

### Tech Stack Layers

```
┌──────────────────────────────────────────────────────────────────┐
│  FRONTEND: Next.js 15 + React 19                                  │
│  - App Router for routing                                         │
│  - Server & Client Components                                     │
│  - ReactFlow for visual workflow                                  │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  STATE MANAGEMENT: React Context                                  │
│  - UserDetailContext: User info, tokens                           │
│  - WorkflowContext: Nodes, edges, selection                       │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  API LAYER: Next.js API Routes                                    │
│  - /api/agent-chat: Chat with agents                              │
│  - /api/agent-sdk: SDK for external use                           │
│  - /api/generate-agent-tool-config: Generate configs              │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  BACKEND: Convex (Serverless)                                     │
│  - UserTable: User records                                        │
│  - AgentTable: Agent configs, nodes, edges                        │
│  - ConversationTable: Chat histories                              │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌──────────────────────────────────────────────────────────────────┐
│  EXTERNAL SERVICES                                                │
│  - Clerk: Authentication                                          │
│  - OpenAI: AI agent intelligence                                  │
│  - Arcjet: Rate limiting & security                               │
└──────────────────────────────────────────────────────────────────┘
```

---

## How to Add Components

### 1. Create a New Custom Node

**Step 1:** Create the node component in `app/agent-builder/_customNodes/`

```tsx
// app/agent-builder/_customNodes/MyCustomNode.tsx
"use client"
import React from 'react'
import { Handle, Position } from '@xyflow/react'

function MyCustomNode({ data }: { data: any }) {
    return (
        <div className='p-4 border rounded-lg bg-white shadow'>
            {/* Input handle (connection point) */}
            <Handle type="target" position={Position.Top} />

            {/* Node content */}
            <div className='flex items-center gap-2'>
                <span className='text-xl'>🔧</span>
                <h3>{data.label || 'My Custom Node'}</h3>
            </div>

            {/* Output handle */}
            <Handle type="source" position={Position.Bottom} />
        </div>
    )
}

export default MyCustomNode
```

**Step 2:** Register the node type in `types/AgentType.tsx`

```tsx
// types/AgentType.tsx
import MyCustomNode from '@/app/agent-builder/_customNodes/MyCustomNode';

export const nodeTypes = {
    StartNode: StartNode,
    AgentNode: AgentNode,
    ApiNode: ApiNode,
    IfElseNode: IfElseNode,
    WhileNode: WhileNode,
    UserApprovalNode: UserApprovalNode,
    EndNode: EndNode,
    MyCustomNode: MyCustomNode,  // Add your node here
};
```

**Step 3:** Add to the tools panel in `app/agent-builder/_components/AgentToolsPanel.tsx`

```tsx
// Add to the AgentTools array
const AgentTools = [
    // ... existing tools
    {
        icon: '🔧',
        label: 'My Custom',
        type: 'MyCustomNode'
    }
];
```

### 2. Create Node Settings Panel

**Step 1:** Create settings component in `app/agent-builder/_nodeSettings/`

```tsx
// app/agent-builder/_nodeSettings/MyCustomSettings.tsx
"use client"
import React, { useContext, useEffect, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { WorkflowContext } from '@/context/WorkflowContext'

function MyCustomSettings() {
    const { selectedNode, setAddedNodes, addedNodes } = useContext(WorkflowContext);
    const [config, setConfig] = useState({
        customField: ''
    });

    useEffect(() => {
        if (selectedNode?.data?.settings) {
            setConfig(selectedNode.data.settings);
        }
    }, [selectedNode]);

    const updateNodeSettings = (key: string, value: any) => {
        const updatedConfig = { ...config, [key]: value };
        setConfig(updatedConfig);

        // Update the node in the workflow
        const updatedNodes = addedNodes.map((node: any) => {
            if (node.id === selectedNode?.id) {
                return {
                    ...node,
                    data: {
                        ...node.data,
                        settings: updatedConfig
                    }
                };
            }
            return node;
        });
        setAddedNodes(updatedNodes);
    };

    return (
        <div className='space-y-4'>
            <h3 className='font-bold'>My Custom Node Settings</h3>
            <div>
                <Label>Custom Field</Label>
                <Input
                    value={config.customField}
                    onChange={(e) => updateNodeSettings('customField', e.target.value)}
                    placeholder="Enter value..."
                />
            </div>
        </div>
    )
}

export default MyCustomSettings
```

**Step 2:** Add to the settings panel in `app/agent-builder/_components/SettingPanel.tsx`

```tsx
// Import your settings component
import MyCustomSettings from '../_nodeSettings/MyCustomSettings';

// Add to the switch statement in SettingPanel
switch (selectedNode?.type) {
    // ... existing cases
    case 'MyCustomNode':
        return <MyCustomSettings />;
}
```

### 3. Add a New Page

```tsx
// app/my-new-page/page.tsx
import React from 'react'

export default function MyNewPage() {
    return (
        <div className='p-10'>
            <h1 className='text-2xl font-bold'>My New Page</h1>
            <p>Content here...</p>
        </div>
    )
}
```

### 4. Add a New API Route

```tsx
// app/api/my-endpoint/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
    return NextResponse.json({ message: 'Hello!' });
}

export async function POST(request: NextRequest) {
    const body = await request.json();
    // Process the request
    return NextResponse.json({ success: true, data: body });
}
```

---

## Full Setup with Backend

To enable full functionality with Convex backend and authentication:

### 1. Create Environment Variables

Create a `.env.local` file:

```env
# Convex (Backend)
CONVEX_DEPLOYMENT=your-deployment-id
NEXT_PUBLIC_CONVEX_URL=https://your-convex-url.convex.cloud

# Clerk (Authentication)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_xxx
CLERK_SECRET_KEY=sk_xxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/

# OpenAI (AI functionality)
OPENAI_API_KEY=sk-xxx

# Arcjet (Rate limiting)
ARCJET_KEY=ajkey_xxx
```

### 2. Re-enable Authentication

To restore authentication, revert the changes in these files:
- `middleware.ts` - Restore Clerk middleware
- `app/layout.tsx` - Restore ClerkProvider
- `app/provider.tsx` - Restore Clerk useUser hook
- Other dashboard components - Restore Clerk/Convex imports

### 3. Run Convex Backend

```bash
npx convex dev
```

### 4. Run Next.js

```bash
npm run dev
```

---

## API Reference

### Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/agent-chat` | GET | Get conversation ID |
| `/api/agent-chat` | POST | Send message to agent |
| `/api/agent-sdk` | POST | SDK endpoint for external use |
| `/api/generate-agent-tool-config` | POST | Generate agent config from workflow |

### Context APIs

**UserDetailContext:**
```tsx
const { userDetail, setUserDetail } = useContext(UserDetailContext);
// userDetail: { _id, name, email, token, subscription }
```

**WorkflowContext:**
```tsx
const {
    addedNodes,      // Array of nodes
    setAddedNodes,   // Update nodes
    nodeEdges,       // Array of edges
    setNodeEdges,    // Update edges
    selectedNode,    // Currently selected node
    setSelectedNode  // Select a node
} = useContext(WorkflowContext);
```

---

## Helpful Commands

| Command | Description |
|----------|-------------|
| `npm run dev` | Starts the Next.js development server |
| `npx convex dev` | Starts Convex local backend |
| `npx convex deploy` | Deploys Convex functions to production |
| `npm run build` | Builds your Next.js app |
| `npm run start` | Runs the production build |

---

## License

This project is for demonstration purposes.

### Original Author
**Rahul** - [@TubeGuruji](https://www.youtube.com/@TubeGuruji)
