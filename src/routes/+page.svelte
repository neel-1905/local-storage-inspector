<script lang="ts">
    import EmptyState from "$lib/components/scan/empty-state.svelte";
    import Hero from "$lib/components/scan/hero.svelte";
    import Overview from "$lib/components/scan/overview.svelte";
    import UrlForm from "$lib/components/scan/url-form.svelte";
    import PerformanceCard from "$lib/components/scan/performance-card.svelte";

    import type { ScanReport } from "$lib/server/crawler/types";
    import FrameworksCard from "$lib/components/scan/frameworks-card.svelte";
    import SecurityCard from "$lib/components/scan/security-card.svelte";

    let report = $state<ScanReport | null>(null);
</script>

<div class="container mx-auto px-6 py-10">
    <Hero>
        <UrlForm
            onComplete={(result) => {
                report = result;
            }}
        />
    </Hero>

    {#if report}
        <Overview {report} />

        <div class="mt-8 grid gap-6 lg:grid-cols-2">
            <PerformanceCard performance={report.analysis.performance} />

            <FrameworksCard frameworks={report.analysis.frameworks} />

            <SecurityCard security={report.analysis.security} />
        </div>
    {:else}
        <EmptyState />
    {/if}
</div>
