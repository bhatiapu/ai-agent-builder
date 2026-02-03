"use client"
import { Button } from '@/components/ui/button'
import { Loader2Icon, Plus } from 'lucide-react'
import React, { useContext, useState } from 'react'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input'
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation'
import { UserDetailContext } from '@/context/UserDetailContext'
import { toast } from 'sonner'

// Authentication disabled for local testing
// Original: import { useMutation } from 'convex/react'
// Original: import { api } from '@/convex/_generated/api'
// Original: import { useAuth } from '@clerk/nextjs'

function CreateAgentSection() {
    const [openDialog, setOpenDialog] = useState(false);
    const [agentName, setAgentName] = useState<string>();
    const router = useRouter();
    const [loader, setLoader] = useState(false);
    const { userDetail } = useContext(UserDetailContext);
    // Mock: treat as free user for local testing
    const isPaidUser = false;

    const CreateAgent = async () => {

        if (!isPaidUser && userDetail && userDetail.remainingCredits <= 0) {
            toast.error("You have reached the limit of free agents. Please upgrade your plan to create more agents.");
            return;
        }
        setLoader(true);
        const agentId = uuidv4();//Generate Unique agent id

        // Mock: In local mode, we just navigate to agent builder
        // Data persistence would require Convex backend
        console.log('Creating agent:', { agentId, name: agentName, userId: userDetail?._id });
        setOpenDialog(false);
        setLoader(false);
        //Navigate to Agent Builder Screen
        router.push('/agent-builder/' + agentId)
    }

    return (
        <div className='space-y-2 flex flex-col justify-center items-center mt-24'>
            <h2 className='font-bold text-2xl'>Create AI Agent</h2>
            <p className='text-lg'>Build a AI Agent workflow with custom logic and tools</p>

            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogTrigger asChild>
                    <Button size={'lg'} onClick={() => setOpenDialog(true)}> <Plus /> Create </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Enter Agent Name</DialogTitle>
                        <DialogDescription>
                            <Input placeholder='Agent Name' onChange={(event) => setAgentName(event.target.value)} />
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose>
                            <Button variant={'ghost'}>Cancel</Button>
                        </DialogClose>
                        <Button onClick={() => CreateAgent()} disabled={loader}>
                            {loader && <Loader2Icon className='animate-spin' />}
                            Create</Button>
                    </DialogFooter>
                </DialogContent>

            </Dialog>
        </div>
    )
}

export default CreateAgentSection