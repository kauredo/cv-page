export interface Project {
	title: string;
	slug: string;
	description: string;
	details: string;
	stack: string[];
	github?: string;
	updatedAt: string;
	images: string[];
	link?: string;
	imageAlts?: string[];
	applicationCategory?: string;
	operatingSystem?: string;
}

export interface Experience {
	title: string;
	company: string;
	period: string;
	description: string;
	logo?: string;
	achievements?: string[];
	skills?: string[];
}

export interface Education {
	degree: string;
	institution: string;
	period: string;
	description: string;
}
