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
		// Simula fetch de local JSON com latência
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
		// simples replace no array (simula save)
		setLeads((prev) => (prev ? prev.map((l) => (l.id === updated.id ? updated : l)) : prev));
		return Promise.resolve();
	};

	const handleConvert = (opp: Opportunity) => {
		setOpps((prev) => [opp, ...prev]);
		// opcional: marcar lead como Qualified
		setLeads((prev) => (prev ? prev.map((l) => (l.id === opp.id.replace("O-", "L-") ? { ...l, status: "Qualified" } : l)) : prev));
	};

	if (error) return <div className="p-6 text-red-600">{error}</div>;
	if (!leads) return <Loading />;

	return (
		<div className="min-h-screen p-6 md:p-10 space-y-6">
			<h1 className="text-2xl font-bold">Mini Seller Console</h1>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<div>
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
						{filtered.length === 0 ? <EmptyState text="Sem leads correspondentes" /> : <LeadTable leads={filtered} onOpen={(l) => setSelected(l)} />}
					</div>
				</div>

				<div className="space-y-4">
					<div className="bg-white p-4 rounded shadow">
						<h2 className="font-semibold">Resumo</h2>
						<div className="mt-2 text-sm text-gray-600">
							<div>Leads totais: {leads.length}</div>
							<div>Leads filtrados: {filtered.length}</div>
							<div>Oportunidades: {opps.length}</div>
						</div>
					</div>

					<div className="bg-white p-4 rounded shadow">
						<h2 className="font-semibold mb-3">Oportunidades</h2>
						<OpportunitiesTable opportunities={opps} />
					</div>
				</div>
			</div>

			<LeadDetailPanel lead={selected} onClose={() => setSelected(null)} onSave={handleSave} onConvert={handleConvert} />
		</div>
	);
}

export default App;
