<script lang="ts">
    import { DatabaseZap } from "@lucide/svelte";
</script>

<div
    class="flex flex-col items-center justify-center rounded-xl border border-dashed p-12 text-center"
>
    <div
        class="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-muted"
    >
        <DatabaseZap class="h-7 w-7 text-muted-foreground" />
    </div>

    <h2 class="text-xl font-semibold">Ready to inspect a website</h2>

    <p class="mt-2 max-w-md text-sm text-muted-foreground">
        Enter a public URL above to analyze its localStorage, detect security
        issues, identify frameworks, and inspect storage usage.
    </p>
</div>
