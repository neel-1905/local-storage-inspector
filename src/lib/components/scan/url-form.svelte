<script lang="ts">
    import { LoaderCircle, Search } from "@lucide/svelte";

    import { Button } from "$lib/components/ui/button";
    import { Input } from "$lib/components/ui/input";

    import type { ScanReport } from "$lib/server/crawler/types";

    // We'll fix this import path once we move the remote function.
    import { scan } from "$lib/remote/scan.remote";

    interface Props {
        onComplete: (report: ScanReport) => void;
    }

    let { onComplete }: Props = $props();

    let url = $state("");
    let loading = $state(false);
    let error = $state<string | null>(null);

    async function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        const value = url.trim();

        if (!value) return;

        loading = true;
        error = null;

        try {
            const report = await scan(value);

            onComplete(report);
        } catch (err) {
            console.error(err);

            error =
                err instanceof Error
                    ? err.message
                    : "Something went wrong while scanning.";
        } finally {
            loading = false;
        }
    }
</script>

<form
    class="mx-auto flex w-full max-w-3xl gap-3"
    onsubmit={(e) => handleSubmit(e)}
>
    <Input
        bind:value={url}
        type="url"
        placeholder="https://example.com"
        class="h-12"
        disabled={loading}
    />

    <Button type="submit" size="lg" disabled={loading || !url.trim()}>
        {#if loading}
            <LoaderCircle class="mr-2 h-4 w-4 animate-spin" />
            Scanning...
        {:else}
            <Search class="mr-2 h-4 w-4" />
            Scan
        {/if}
    </Button>
</form>

{#if error}
    <p class="mt-4 text-sm text-destructive">
        {error}
    </p>
{/if}
