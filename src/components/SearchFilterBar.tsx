import React from "react";

type Props = {
	q: string;
	onQ: (v: string) => void;
	status: string;
	onStatus: (s: string) => void;
	onClear: () => void;
	onSortToggle: () => void;
	sortDesc: boolean;
};

export const SearchFilterBar: React.FC<Props> = ({ q, onQ, status, onStatus, onClear, onSortToggle, sortDesc }) => {
	return (
		<div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between p-4 bg-white rounded shadow">
			<div className="flex gap-2 items-center">
				<input value={q} onChange={(e) => onQ(e.target.value)} placeholder="Buscar por nome ou empresa..." className="border px-3 py-2 rounded" />
				<select value={status} onChange={(e) => onStatus(e.target.value)} className="border px-3 py-2 rounded">
					<option value="">Todos os status</option>
					<option value="New">New</option>
					<option value="Contacted">Contacted</option>
					<option value="Qualified">Qualified</option>
					<option value="Lost">Lost</option>
				</select>
				<button onClick={onClear} className="px-3 py-2 bg-gray-100 rounded">
					Limpar
				</button>
			</div>
			<div className="flex gap-2 items-center">
				<button onClick={onSortToggle} className="px-3 py-2 bg-blue-600 text-white rounded">
					Ordenar por score {sortDesc ? "↓" : "↑"}
				</button>
			</div>
		</div>
	);
};
