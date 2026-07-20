<script lang="ts">
    import { DatabaseZap } from "@lucide/svelte";
    import type { Snippet } from "svelte";

    interface Props {
        children: Snippet;
    }

    let { children }: Props = $props();
</script>

<div
    class="container mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center px-6"
>
    <div
        class="mx-auto flex w-full max-w-3xl flex-col items-center text-center"
    >
        <div
            class="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border bg-muted"
        >
            <DatabaseZap class="h-8 w-8" />
        </div>

        <h1 class="text-4xl font-bold tracking-tight sm:text-6xl">
            Analyze localStorage in seconds
        </h1>

        <p class="mt-6 max-w-2xl text-lg text-muted-foreground">
            Inspect performance, detect security risks, and discover the
            frameworks powering any public website.
        </p>

        <div class="mt-10 w-full">
            {@render children()}
        </div>

        <div
            class="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
        >
            <div>✓ No installation required</div>
            <div>✓ Playwright powered</div>
            <div>✓ Instant analysis</div>
        </div>
    </div>
</div>
