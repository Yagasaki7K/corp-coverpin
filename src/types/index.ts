export type LeadStatus = "New" | "Contacted" | "Qualified" | "Lost";

export type Lead = {
	id: string;
	name: string;
	company: string;
	email: string;
	source: string;
	score: number;
	status: LeadStatus;
};

export interface Opportunity {
	id: string;
	name: string;
	stage: string;
	amount?: number;
	accountName: string;
}
