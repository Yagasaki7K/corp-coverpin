import React from "react";
import type { Lead } from "../types";
import { LeadRow } from "./LeadRow";

type Props = {
	leads: Lead[];
	onOpen: (l: Lead) => void;
};

export const LeadTable: React.FC<Props> = ({ leads, onOpen }) => {
	return (
		<div className="overflow-x-auto bg-white rounded shadow">
			<table className="min-w-full">
				<thead className="bg-gray-100">
					<tr>
						<th className="p-2 text-left">Name</th>
						<th className="p-2 text-left">Company</th>
						<th className="p-2 text-left">Email</th>
						<th className="p-2 text-left">Source</th>
						<th className="p-2 text-center">Score</th>
						<th className="p-2 text-center">Status</th>
					</tr>
				</thead>
				<tbody>
					{leads.map((l) => (
						<LeadRow key={l.id} lead={l} onOpen={onOpen} />
					))}
				</tbody>
			</table>
		</div>
	);
};
