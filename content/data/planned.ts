import type { PlannedItem } from '@/lib/content/schema';

// Planned work. Nothing here is built yet, and the site says so.
export const planned: PlannedItem[] = [
	{
		slug: 'rag-fin-qa',
		title: 'rag-fin-qa',
		oneLiner:
			'Cited Q&A over SEC 10-K filings, with one LLM served on TensorRT-LLM, Triton and vLLM on the same GPU to compare latency, quality and cost. Planned in detail; nothing measured yet.',
		stack: ['RAG', 'FinanceBench', 'TensorRT-LLM', 'Triton', 'vLLM'],
	},
	{
		slug: 'cuda-quant-kernels',
		title: 'cuda-quant-kernels',
		oneLiner: 'Hand-written CUDA kernels for quant workloads, profiled with Nsight — my own kernels this time, not the samples.',
		stack: ['CUDA', 'Nsight'],
	},
];
