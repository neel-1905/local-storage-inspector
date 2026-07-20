<script lang="ts">
    import ShieldAlert from "@lucide/svelte/icons/shield-alert";

    import { Badge } from "$lib/components/ui/badge";
    import {
        Card,
        CardContent,
        CardHeader,
        CardTitle,
    } from "$lib/components/ui/card";

    import type { SecurityFinding } from "$lib/server/crawler/types";

    interface Props {
        security: SecurityFinding[];
    }

    let { security }: Props = $props();

    function badgeVariant(
        severity: SecurityFinding["severity"],
    ): "default" | "secondary" | "destructive" {
        switch (severity) {
            case "high":
                return "destructive";

            case "medium":
                return "default";

            default:
                return "secondary";
        }
    }
</script>

<Card class="h-full">
    <CardHeader>
        <CardTitle class="flex items-center gap-2">
            <ShieldAlert class="h-5 w-5" />
            Security
        </CardTitle>
    </CardHeader>

    <CardContent>
        {#if security.length === 0}
            <div
                class="flex min-h-40 items-center justify-center rounded-lg border border-dashed"
            >
                <p class="text-sm text-muted-foreground">
                    No security issues detected.
                </p>
            </div>
        {:else}
            <div class="space-y-3">
                {#each security as finding}
                    <div class="rounded-lg border p-4">
                        <div class="flex items-center justify-between gap-4">
                            <div>
                                <h3 class="font-medium">
                                    {finding.type}
                                </h3>

                                <p class="mt-1 text-sm text-muted-foreground">
                                    {finding.message}
                                </p>
                            </div>

                            <Badge variant={badgeVariant(finding.severity)}>
                                {finding.severity}
                            </Badge>
                        </div>

                        <div class="mt-3">
                            <code class="rounded bg-muted px-2 py-1 text-xs">
                                {finding.key}
                            </code>
                        </div>
                    </div>
                {/each}
            </div>
        {/if}
    </CardContent>
</Card>
