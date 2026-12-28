import type { PageLoad } from './$types';
import cv from '#lib/data/cv_pt.json';
import { cvMetaTags } from '#lib/cvMeta.js';

export const load: PageLoad = async () => ({
	pageMetaTags: cvMetaTags(
		cv,
		'pt_PT',
		'Currículo de Vasco Kaufmann Figueiredo, Programador Full Stack e CTO',
		'Cofundador e CTO da UpSpeech, em Lisboa. Há seis anos que desenvolvo produtos em Rails e React, em agências, numa startup de saúde e em projetos próprios.'
	)
});
