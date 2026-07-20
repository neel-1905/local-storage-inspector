<script lang="ts">
    import Database from "@lucide/svelte/icons/database";
    import HardDrive from "@lucide/svelte/icons/hard-drive";
    import ShieldAlert from "@lucide/svelte/icons/shield-alert";
    import Layers from "@lucide/svelte/icons/layers";

    import StatCard from "./stat-card.svelte";

    import type { ScanReport } from "$lib/server/crawler/types";

    interface Props {
        report: ScanReport;
    }

    let { report }: Props = $props();

    const analysis = $derived(report.analysis);
</script>

<div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
    <StatCard
        title="Entries"
        value={analysis.entries.length}
        description="Keys stored in localStorage"
        icon={Database}
    />

    <StatCard
        title="Total Size"
        value={analysis.performance.prettyTotalSize}
        description="Combined storage usage"
        icon={HardDrive}
    />

    <StatCard
        title="Frameworks"
        value={analysis.frameworks.length}
        description="Detected technologies"
        icon={Layers}
    />

    <StatCard
        title="Security Findings"
        value={analysis.security.length}
        description="Potential security issues"
        icon={ShieldAlert}
    />
</div>
