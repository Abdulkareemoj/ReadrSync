import type { IAgents } from "@packages/agents";

/**
 * Retrieves the singleton instance of initialized agents.
 * Must only be called after the store provider or desktop bootstrap initializes them.
 */
export function getInitializedAgents(): IAgents {
	const injectedAgents =
		typeof window !== "undefined"
			? (
					window as unknown as {
						__BOOKMARKREADER_AGENTS__?: IAgents;
					}
				).__BOOKMARKREADER_AGENTS__
			: undefined;

	if (!injectedAgents) {
		throw new Error("Agents not initialized.");
	}

	return injectedAgents;
}
