import { describe, expect, it } from 'vitest';
import { Kunfupay } from '../nodes/Kunfupay/Kunfupay.node';
import kunfupayCodex from '../nodes/Kunfupay/Kunfupay.node.json';
import { KunfupayTrigger } from '../nodes/KunfupayTrigger/KunfupayTrigger.node';
import triggerCodex from '../nodes/KunfupayTrigger/KunfupayTrigger.node.json';
import { name as packageName } from '../package.json';

describe('node codex identifiers', () => {
	it.each([
		{ node: new Kunfupay(), codex: kunfupayCodex },
		{ node: new KunfupayTrigger(), codex: triggerCodex },
	])('uses the fully qualified name for $node.description.name', ({ node, codex }) => {
		expect(codex.node).toBe(`${packageName}.${node.description.name}`);
	});
});
