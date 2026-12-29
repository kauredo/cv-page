import type { PageLoad } from './$types';
import cv from '#lib/data/cv.json';
import { cvMetaTags } from '#lib/cvMeta.js';

export const load: PageLoad = async () => ({
	pageMetaTags: cvMetaTags(
		cv,
		'en_IE',
		'Vasco Kaufmann Figueiredo CV, Full Stack Developer and CTO',
		"Co-founder and CTO of UpSpeech, based in Lisbon. I've spent six years shipping Rails and React products at agencies, at a health-tech startup and on my own."
	)
});
