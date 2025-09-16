import React from "react";
import type { Opportunity } from "../types";

export const OpportunitiesTable: React.FC<{ opportunities: Opportunity[] }> = ({ opportunities }) => {
	if (!opportunities.length) {
		return <div className="p-4 text-gray-500">Nenhuma oportunidade criada.</div>;
	}

	return (
		<div className="overflow-x-auto bg-white rounded shadow">
			<table className="min-w-full">
				<thead className="bg-gray-100">
					<tr>
						<th className="p-2 text-left">ID</th>
						<th className="p-2 text-left">Nome</th>
						<th className="p-2 text-left">Conta</th>
						<th className="p-2 text-left">Stage</th>
						<th className="p-2 text-right">Amount</th>
					</tr>
				</thead>
				<tbody>
					{opportunities.map((op) => (
						<tr key={op.id} className="odd:bg-white even:bg-gray-50">
							<td className="p-2 border">{op.id}</td>
							<td className="p-2 border">{op.name}</td>
							<td className="p-2 border">{op.accountName}</td>
							<td className="p-2 border">{op.stage}</td>
							<td className="p-2 border text-right">{op.amount ?? "-"}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};
