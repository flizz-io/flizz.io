export interface FeatureItem {
	title: string;
	description: string;
}

export interface Service {
	slug: string;
	heading: string;
	subHeading: string;
	text: string;
	youNeedUsIf: string[];
	howWeDoIt: FeatureItem[];
	whatYouGet: FeatureItem[];
}
