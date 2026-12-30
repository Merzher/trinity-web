import { AppShell } from "@/components/layout";

export default function Home() {
  return (
    <AppShell>
      <div className="flex flex-1 flex-col gap-8">
        <section className="space-y-3">
          <p className="text-sm font-medium text-primary">Trinity escrow</p>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Milestone-based payments, built for trust.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Create escrow deals, track milestones, and release funds transparently on Stellar.
            This workspace brings your deals, activity, and approvals into one place.
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-5 text-card-foreground shadow-sm">
            <p className="text-sm font-medium text-muted-foreground">Active deals</p>
            <p className="mt-2 text-2xl font-semibold">0</p>
            <p className="mt-1 text-sm text-muted-foreground">Deals currently in progress.</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 text-card-foreground shadow-sm">
            <p className="text-sm font-medium text-muted-foreground">Pending milestones</p>
            <p className="mt-2 text-2xl font-semibold">0</p>
            <p className="mt-1 text-sm text-muted-foreground">Milestones awaiting review.</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 text-card-foreground shadow-sm sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-medium text-muted-foreground">Total secured</p>
            <p className="mt-2 text-2xl font-semibold">—</p>
            <p className="mt-1 text-sm text-muted-foreground">Funds held in escrow contracts.</p>
          </div>
        </section>

        <section className="rounded-lg border border-dashed border-border bg-muted/30 p-6">
          <h2 className="text-lg font-semibold text-foreground">Get started</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Connect your workflow by creating a deal, inviting a counterparty, and defining
            milestones. Your dashboard will populate as activity happens.
          </p>
        </section>
      </div>
    </AppShell>
  );
}
