import type { AgentEvent, AgentRunResult, LLMClient } from "./types.js";
import { Memory } from "./memory/memory.js";
import { ToolRegistry } from "./tools/registry.js";
export interface AgentOptions {
    name?: string;
    llm: LLMClient;
    tools?: ToolRegistry;
    memory?: Memory;
    systemPrompt?: string;
    /** 单轮对话内最多调用 LLM 的次数，防止失控循环 */
    maxSteps?: number;
    model?: string;
    temperature?: number;
    onEvent?: (event: AgentEvent) => void;
}
/**
 * Agent 雏形核心：[LLM ↔ 工具] 循环。
 * run() 一轮 = 一次用户输入 → 若干步 LLM 调用与工具执行 → 最终文本回复。
 */
export declare class Agent {
    readonly name: string;
    readonly memory: Memory;
    readonly tools: ToolRegistry;
    private readonly llm;
    private readonly maxSteps;
    private readonly model;
    private readonly temperature;
    private readonly onEvent;
    constructor(options: AgentOptions);
    /** 跑一轮对话 */
    run(input: string, options?: {
        signal?: AbortSignal;
    }): Promise<AgentRunResult>;
    /** 清空历史（保留 system prompt） */
    reset(): void;
    private emit;
}
