<script lang="ts">
    import type { Component } from "svelte";

    interface Props {
        title: string;
        value: string | number;
        description?: string;
        icon?: Component;
    }

    let { title, value, description, icon: Icon }: Props = $props();
</script>

<div
    class="rounded-xl border bg-card p-6 shadow-sm transition-colors hover:bg-accent/30"
>
    <div class="flex items-start justify-between">
        <div>
            <p class="text-sm text-muted-foreground">
                {title}
            </p>

            <h3 class="mt-2 text-3xl font-bold tracking-tight">
                {value}
            </h3>
        </div>

        {#if Icon}
            <div
                class="flex h-10 w-10 items-center justify-center rounded-lg bg-muted"
            >
                <Icon class="h-5 w-5" />
            </div>
        {/if}
    </div>

    {#if description}
        <p class="mt-4 text-sm text-muted-foreground">
            {description}
        </p>
    {/if}
</div>
