import AgentNode from "@/app/agent-builder/_customNodes/AgentNode";
import ApiNode from "@/app/agent-builder/_customNodes/ApiNode";
import EndNode from "@/app/agent-builder/_customNodes/EndNode";
import IfElseNode from "@/app/agent-builder/_customNodes/IfElseNode";
import StartNode from "@/app/agent-builder/_customNodes/StartNode";
import UserApprovalNode from "@/app/agent-builder/_customNodes/UserApprovalNode";
import WhileNode from "@/app/agent-builder/_customNodes/WhileNode";
import { Id } from "@/convex/_generated/dataModel"

export type Agent = {
    _id: Id<"AgentTable">,
    agentId: string,
    config?: any,
    published: boolean,
    name: string,
    userId: Id<"UserTable">,
    nodes?: any,
    edges?: any,
    _creationTime: number,
    agentToolConfig?: any
}


export const nodeTypes = {
    StartNode: StartNode,
    AgentNode: AgentNode,
    EndNode: EndNode,
    IfElseNode: IfElseNode,
    WhileNode: WhileNode,
    UserApprovalNode: UserApprovalNode,
    ApiNode: ApiNode
};