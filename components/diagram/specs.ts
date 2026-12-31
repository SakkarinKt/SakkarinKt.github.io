import type { DiagramSpec } from './types';

const janus: DiagramSpec = {
	title: 'janus-chrysalis research loop',
	description:
		'Top row: a scheduled Claude agent reads the goal file, runs one bounded increment, and opens a PR with a stand-up; the human reviews, records irreversible decisions as ADRs, and merges, which updates the goal. Bottom row: the experiment — a two-agent gridworld feeds per-agent RSSM world models; one agent is frozen at step k, and paired runs with the partner learning versus frozen give the drift-attributable prediction error, which flows back into the PR.',
	width: 820,
	height: 345,
	groups: [
		{ label: 'daily loop', x: 20, y: 16, w: 780, h: 144 },
		{ label: 'experiment', x: 20, y: 196, w: 780, h: 132 },
	],
	nodes: [
		{ id: 'goal', label: 'loop/GOAL.md', sub: 'standing goal + limits', x: 105, y: 108, w: 140 },
		{ id: 'agent', label: 'Claude agent', sub: 'one bounded increment/day', x: 290, y: 108, w: 165, tone: 'teal' },
		{ id: 'pr', label: 'PR + stand-up', sub: 'done · learned · asks', x: 475, y: 108, w: 150 },
		{ id: 'human', label: 'Human review', sub: 'ADRs for irreversible calls', x: 680, y: 108, w: 185, tone: 'accent' },
		{ id: 'env', label: '2-agent gridworld', sub: '8×8, partial views', x: 105, y: 268, w: 150 },
		{ id: 'wm', label: 'RSSM × 2', sub: 'tfjs · KL free bits', x: 280, y: 268, w: 130, tone: 'teal' },
		{ id: 'freeze', label: 'Freeze agent at k', sub: 'paired runs, parity-checked', x: 462, y: 268, w: 180 },
		{ id: 'delta', label: 'Δ prediction error', sub: 'partner learning − frozen', x: 680, y: 268, w: 185, tone: 'amber' },
	],
	edges: [
		{ from: 'goal', to: 'agent' },
		{ from: 'agent', to: 'pr' },
		{ from: 'pr', to: 'human' },
		{ from: 'human', to: 'goal', label: 'merge → next increment', bend: 78 },
		{ from: 'env', to: 'wm' },
		{ from: 'wm', to: 'freeze' },
		{ from: 'freeze', to: 'delta' },
		{ from: 'agent', to: 'wm', label: 'runs', dashed: true },
		{ from: 'delta', to: 'pr', label: 'results', dashed: true },
	],
};

const maxent: DiagramSpec = {
	title: 'maxent-actorcritic-portfolio pipeline',
	description:
		'A matrix runner expands variants, folds and seeds into YAML configs. Each config selects a data snapshot of 10 ETFs, currently synthetic, which feeds a long-only portfolio environment with a cash bucket. A max-entropy agent with a Dirichlet policy and truncated-quantile critics trains against it. A shared accountant applies the same costs, weight drift and cash rate to the environment and to eight baselines, and both are scored on the same walk-forward test years, 2020 to 2024.',
	width: 880,
	height: 370,
	nodes: [
		{ id: 'matrix', label: 'Matrix runner', sub: 'variants × folds × seeds', x: 110, y: 60, w: 180, tone: 'amber' },
		{ id: 'agent', label: 'Max-ent agent', sub: 'Dirichlet policy · TQC', x: 520, y: 60, w: 170, tone: 'teal' },
		{ id: 'cfg', label: 'YAML config + seed', sub: 'snapshotted per run', x: 110, y: 195, w: 165 },
		{ id: 'data', label: 'Data snapshot', sub: '10 ETFs, synthetic', x: 310, y: 195, w: 150 },
		{ id: 'env', label: 'Portfolio env', sub: 'long-only · cash', x: 520, y: 195, w: 150 },
		{ id: 'eval', label: 'Walk-forward test', sub: '2020–2024, net of costs', x: 765, y: 195, w: 180, tone: 'accent' },
		{ id: 'acct', label: 'Shared accountant', sub: 'costs · drift · cash rate', x: 520, y: 320, w: 185 },
		{ id: 'base', label: '8 baselines', sub: 'rules + random', x: 765, y: 320, w: 150 },
	],
	edges: [
		{ from: 'matrix', to: 'cfg' },
		{ from: 'cfg', to: 'data' },
		{ from: 'data', to: 'env' },
		{ from: 'agent', to: 'env', label: 'weights', bend: 60 },
		{ from: 'env', to: 'agent', label: 'reward', bend: 60 },
		{ from: 'env', to: 'eval' },
		{ from: 'acct', to: 'env' },
		{ from: 'acct', to: 'base' },
		{ from: 'base', to: 'eval', label: 'same dates', dashed: true },
	],
};

export const DIAGRAMS = { janus, maxent } as const;
export type DiagramName = keyof typeof DIAGRAMS;
