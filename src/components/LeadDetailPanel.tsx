import React, { useState, useEffect } from "react";
import type { Lead, Opportunity } from "../types";
import { isValidEmail, simulateLatency } from "../utils";

type Props = {
	lead?: Lead | null;
	onClose: () => void;
	onSave: (updated: Lead) => Promise<void>;
	onConvert: (opp: Opportunity) => void;
};

export const LeadDetailPanel: React.FC<Props> = ({ lead, onClose, onSave, onConvert }) => {
	const [local, setLocal] = useState<Lead | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => setLocal(lead ?? null), [lead]);

	if (!lead) return null;

	const handleSave = async () => {
		if (!local) return;
		if (!isValidEmail(local.email)) {
			setError("Formato de email inválido.");
			return;
		}
		setError(null);
		setLoading(true);
		try {
			// simula chamada
			await simulateLatency(true, 700);
			await onSave(local);
			setLoading(false);
			onClose();
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
		} catch (err) {
			setLoading(false);
			setError("Falha ao salvar. Tente novamente.");
		}
	};

	const handleConvert = () => {
		if (!local) return;
		const opp: Opportunity = {
			id: `O-${Date.now()}`,
			name: local.name,
			stage: "Prospecting",
			amount: undefined,
			accountName: local.company,
		};
		onConvert(opp);
		onClose();
	};

	return (
		<>
			<div className="fixed inset-0 z-40 slide-over-bg" onClick={onClose} />
			<div className="fixed right-0 top-0 bottom-0 z-50 w-full md:w-2/5 bg-white shadow-lg p-6 overflow-auto">
				<div className="flex justify-between items-center">
					<h3 className="text-xl font-semibold">Lead: {lead.name}</h3>
					<button onClick={onClose} className="text-gray-500">
						Fechar
					</button>
				</div>

				<div className="mt-4 space-y-4">
					<div>
						<label className="text-sm text-gray-600">Empresa</label>
						<div className="mt-1">{local?.company}</div>
					</div>

					<div>
						<label className="text-sm text-gray-600">Email</label>
						<input
							value={local?.email || ""}
							onChange={(e) => setLocal((s) => (s ? { ...s, email: e.target.value } : s))}
							className="w-full border rounded px-3 py-2 mt-1"
						/>
					</div>

					<div>
						<label className="text-sm text-gray-600">Status</label>
						<select
							value={local?.status || "New"}
							onChange={(e) => setLocal((s) => (s ? { ...s, status: e.target.value as Lead["status"] } : s))}
							className="w-full border rounded px-3 py-2 mt-1"
						>
							<option>New</option>
							<option>Contacted</option>
							<option>Qualified</option>
							<option>Lost</option>
						</select>
					</div>

					{error && <div className="text-red-600">{error}</div>}

					<div className="flex gap-2 mt-4">
						<button onClick={handleSave} disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded">
							{loading ? "Salvando..." : "Salvar"}
						</button>
						<button onClick={onClose} className="px-4 py-2 border rounded">
							Cancelar
						</button>
						<button onClick={handleConvert} className="ml-auto px-4 py-2 bg-green-600 text-white rounded">
							Converter Lead
						</button>
					</div>
				</div>
			</div>
		</>
	);
};
