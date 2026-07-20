<script lang="ts">
    import Boxes from "@lucide/svelte/icons/boxes";

    import { Badge } from "$lib/components/ui/badge";
    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle,
    } from "$lib/components/ui/card";

    import type { FrameworkDetection } from "$lib/server/crawler/types";

    interface Props {
        frameworks: FrameworkDetection[];
    }

    let { frameworks }: Props = $props();
</script>

<Card class="h-full">
    <CardHeader>
        <CardTitle class="flex items-center gap-2">
            <Boxes class="h-5 w-5" />
            Frameworks
        </CardTitle>
    </CardHeader>

    <CardContent>
        {#if frameworks.length === 0}
            <div
                class="flex min-h-40 items-center justify-center rounded-lg border border-dashed"
            >
                <p class="text-sm text-muted-foreground">
                    No known frameworks detected.
                </p>
            </div>
        {:else}
            <div class="space-y-3">
                {#each frameworks as framework}
                    <div class="rounded-lg border p-4">
                        <div class="flex items-center justify-between gap-4">
                            <div>
                                <h3 class="font-medium">
                                    {framework.name}
                                </h3>

                                <p class="mt-1 text-sm text-muted-foreground">
                                    {framework.description}
                                </p>
                            </div>

                            <Badge>Detected</Badge>
                        </div>

                        <div class="mt-3">
                            <code class="rounded bg-muted px-2 py-1 text-xs">
                                {framework.key}
                            </code>
                        </div>
                    </div>
                {/each}
            </div>
        {/if}
    </CardContent>
</Card>
