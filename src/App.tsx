import { useEffect, useMemo, useState } from "react";
import leadsData from "./data/leads.json";
import type { Lead, Opportunity } from "./types";
import { simulateLatency } from "./utils";
import { Loading } from "./components/Loading";
import { EmptyState } from "./components/EmptyState";
import { SearchFilterBar } from "./components/SearchFilterBar";
import { LeadTable } from "./components/LeadTable";
import { LeadDetailPanel } from "./components/LeadDetailPanel";
import { OpportunitiesTable } from "./components/OpportunitiesTable";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
	const [leads, setLeads] = useState<Lead[] | null>(null);
	const [error, setError] = useState<string | null>(null);

	// UI state
	const [query, setQuery] = useLocalStorage<string>("msc:query", "");
	const [statusFilter, setStatusFilter] = useLocalStorage<string>("msc:status", "");
	const [sortDesc, setSortDesc] = useLocalStorage<boolean>("msc:sortDesc", true);
	const [selected, setSelected] = useState<Lead | null>(null);
	const [opps, setOpps] = useState<Opportunity[]>([]);

	useEffect(() => {
		setError(null);
		setLeads(null);
		simulateLatency(leadsData as Lead[], 700)
			.then((d) => setLeads(d))
			.catch(() => setError("Falha ao carregar leads"));
	}, []);

	const filtered = useMemo(() => {
		if (!leads) return [];
		let out = leads;
		if (query) {
			const q = query.toLowerCase();
			out = out.filter((l) => l.name.toLowerCase().includes(q) || l.company.toLowerCase().includes(q));
		}
		if (statusFilter) {
			out = out.filter((l) => l.status === statusFilter);
		}
		out = out.slice().sort((a, b) => (sortDesc ? b.score - a.score : a.score - b.score));
		return out;
	}, [leads, query, statusFilter, sortDesc]);

	const handleSave = async (updated: Lead) => {
		setLeads((prev) => (prev ? prev.map((l) => (l.id === updated.id ? updated : l)) : prev));
		return Promise.resolve();
	};

	const handleConvert = (opp: Opportunity) => {
		setOpps((prev) => [opp, ...prev]);
		setLeads((prev) => (prev ? prev.map((l) => (l.id === opp.id.replace("O-", "L-") ? { ...l, status: "Qualified" } : l)) : prev));
	};

	return (
		<div className="min-h-screen p-6 md:p-10 space-y-6 bg-gray-100 text-gray-900">
			<header className="flex justify-between items-center">
				<h1 className="text-3xl font-bold tracking-tight">Mini Seller Console</h1>
				<a
					href="https://github.com/yagasaki7k/corp-coverpin"
					target="_blank"
					rel="noopener noreferrer"
					className="text-gray-500 hover:text-gray-700 transition"
					title="Repositório do Projeto"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
					</svg>
				</a>
			</header>

			<main className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<section className="space-y-4">
					<SearchFilterBar
						q={query}
						onQ={setQuery}
						status={statusFilter}
						onStatus={setStatusFilter}
						onSortToggle={() => setSortDesc((prev) => !prev)}
						sortDesc={sortDesc}
						onClear={() => {
							setQuery("");
							setStatusFilter("");
							setSortDesc(true);
						}}
					/>
					<div className="mt-4">
						{filtered.length === 0 ? <EmptyState text="No leads found" /> : <LeadTable leads={filtered} onOpen={(l) => setSelected(l)} />}
					</div>
				</section>

				<aside className="space-y-4">
					<div className="bg-white p-6 rounded-lg shadow-sm">
						<h2 className="font-semibold text-lg">Resume</h2>
						<div className="mt-2 text-sm text-gray-600">
							<div>Total Leads: {leads ? leads.length : 0}</div>
							<div>Filtered Leads: {filtered.length}</div>
							<div>Opportunities: {opps.length}</div>
						</div>
					</div>

					<div className="bg-white p-6 rounded-lg shadow-sm">
						<h2 className="font-semibold text-lg mb-3">Opportunities</h2>
						<OpportunitiesTable opportunities={opps} />
					</div>
				</aside>
			</main>

			<LeadDetailPanel lead={selected} onClose={() => setSelected(null)} onSave={handleSave} onConvert={handleConvert} />

			<footer className="mt-8 text-center text-sm text-gray-500">Developed by Anderson Marlon (Yagasaki7K)</footer>

			{error && <div className="p-6 text-red-600">{error}</div>}
			{!leads && <Loading />}
		</div>
	);
}

export default App;
