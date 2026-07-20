<script lang="ts">
    import HardDrive from "@lucide/svelte/icons/hard-drive";
    import AlertTriangle from "@lucide/svelte/icons/triangle-alert";

    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle,
    } from "$lib/components/ui/card";
    import { Badge } from "$lib/components/ui/badge";
    import { Separator } from "$lib/components/ui/separator";

    import type { PerformanceAnalysis } from "$lib/server/crawler/types";

    interface Props {
        performance: PerformanceAnalysis;
    }

    let { performance }: Props = $props();
</script>

<Card>
    <CardHeader>
        <CardTitle class="flex items-center gap-2">
            <HardDrive class="h-5 w-5" />
            Performance
        </CardTitle>
    </CardHeader>

    <CardContent class="space-y-6">
        {#if performance.largestEntry}
            <div>
                <p class="text-sm text-muted-foreground">Largest Entry</p>

                <div
                    class="mt-2 flex items-center justify-between rounded-lg border p-4"
                >
                    <div>
                        <p class="font-medium">
                            {performance.largestEntry.key}
                        </p>

                        <p class="text-sm text-muted-foreground">
                            {performance.largestEntry.prettySize}
                        </p>
                    </div>

                    <Badge>Largest</Badge>
                </div>
            </div>
        {/if}

        <Separator />

        <div>
            <p class="mb-3 text-sm text-muted-foreground">Top Entries</p>

            <div class="space-y-2">
                {#each performance.topEntries as entry}
                    <div
                        class="flex items-center justify-between rounded-lg border p-3"
                    >
                        <span class="truncate font-medium">
                            {entry.key}
                        </span>

                        <Badge variant="secondary">
                            {entry.prettySize}
                        </Badge>
                    </div>
                {/each}
            </div>
        </div>

        {#if performance.oversizedEntries.length}
            <Separator />

            <div>
                <div class="mb-3 flex items-center gap-2">
                    <AlertTriangle class="h-4 w-4 text-yellow-500" />

                    <p class="font-medium">Oversized Entries</p>
                </div>

                <div class="space-y-2">
                    {#each performance.oversizedEntries as entry}
                        <div
                            class="flex items-center justify-between rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-3"
                        >
                            <span>{entry.key}</span>

                            <Badge variant="destructive">
                                {entry.prettySize}
                            </Badge>
                        </div>
                    {/each}
                </div>
            </div>
        {/if}
    </CardContent>
</Card>
