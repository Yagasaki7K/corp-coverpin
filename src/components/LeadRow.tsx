import React from "react";
import type { Lead } from "../types";

type Props = {
	lead: Lead;
	onOpen: (l: Lead) => void;
};

export const LeadRow: React.FC<Props> = ({ lead, onOpen }) => {
	return (
		<tr className="hover:bg-gray-50 cursor-pointer" onClick={() => onOpen(lead)}>
			<td className="p-2 border">{lead.name}</td>
			<td className="p-2 border">{lead.company}</td>
			<td className="p-2 border ">
				<a className="text-blue-600 underline" href={`mailto:${lead.email}`} onClick={(e) => e.stopPropagation()}>
					{lead.email}
				</a>
			</td>
			<td className="p-2 border">{lead.source}</td>
			<td className="p-2 border text-center">{lead.score}</td>
			<td className="p-2 border text-center">{lead.status}</td>
		</tr>
	);
};
