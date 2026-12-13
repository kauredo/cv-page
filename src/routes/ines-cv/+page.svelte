<script lang="ts">
	import cvData from '#lib/data/cv_ines.json';

	type CVSkill = {
		name: string;
		level: string;
		keywords: string[];
		rating: number;
		yearsOfExperience?: number;
	};
	type CVProject = {
		displayName: string;
		website?: string;
		githubUrl?: string;
		description: string;
	};
	type CVAccomplishment = {
		title: string;
		startDate?: string;
		endDate: string;
		link?: string;
		issuer: string;
		description?: string;
	};
	type CVReference = {
		name: string;
		relationship?: string;
		phone?: string;
		email?: string;
		contact?: string;
	};

	const cv = cvData as Omit<
		typeof cvData,
		'skills' | 'projects' | 'accomplishments' | 'references'
	> & {
		skills: CVSkill[];
		projects: CVProject[];
		accomplishments: CVAccomplishment[];
		references: CVReference[];
	};

	const { basics, work, education, skills, projects, accomplishments, references } = cv;

	// Sort skills by years of experience
	const sortedSkills = skills.sort(
		(a, b) => (b.yearsOfExperience || 0) - (a.yearsOfExperience || 0)
	);

	const filteredProfiles = basics.profiles.filter((profile) => {
		return profile.network !== 'gitconnected';
	});

	function handlePrint() {
		window.print();
	}
</script>

<svelte:head>
	<title>{basics.name} - CV</title>
	<meta name="robots" content="noindex, nofollow" />
	<!-- This CV keeps the site's previous display face; the brand's Archivo is Vasco's only. -->
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,SOFT,wght@9..144,30..100,500;9..144,30..100,700;9..144,30..100,900&display=swap"
	/>
</svelte:head>

<section class="screen-only-nav">
	<nav>
		<div class="flex items-center gap-2">
			<span class="text-sm text-gray-500 dark:text-gray-400">{basics.name}</span>
		</div>

		<button
			on:click={handlePrint}
			class="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-700"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<polyline points="6 9 6 2 18 2 18 9" />
				<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1-2 2v5a2 2 0 0 1-2 2h-2" />
				<rect x="6" y="14" width="12" height="8" />
			</svg>
			Print CV
		</button>
	</nav>
</section>

<div class="cv-print ines-cv">
	<header>
		<div class="personal-info">
			<div class="header-main">
				{#if basics.image}
					<img src={basics.image} alt={basics.name} class="avatar w-20 sm:w-[100px]" />
				{/if}
				<div class="name-title">
					<h1 class="text-2xl sm:text-3xl">{basics.name}</h1>
					<p class="title text-base sm:text-lg">{basics.label}</p>
				</div>
			</div>
		</div>
		<div class="contact-info text-left sm:text-right">
			<div class="contact-item">
				<span>{basics.email}</span>
			</div>
			<div class="contact-item">
				<span>{basics.locationAsString}</span>
			</div>
			{#each filteredProfiles as profile, i (i)}
				<div class="contact-item">
					<span>{profile.network}: </span>
					<a href={profile.url} target="_blank" rel="noopener noreferrer">{profile.username}</a>
				</div>
			{/each}
		</div>
	</header>

	<main>
		<section class="summary">
			<h2>Resumo</h2>
			<p class="summary-text">{basics.summary}</p>
		</section>

		<section class="experience">
			<h2>Experiência Profissional</h2>
			<div class="relative">
				<!-- Timeline line -->
				<div
					class="from-vasco-700 via-vasco-800 to-vasco-700 absolute top-0 bottom-0 left-8 w-0.5 bg-gradient-to-b"
				></div>

				{#each work as job, index (index)}
					<div class="relative mb-2 flex items-start">
						<!-- Timeline dot/logo - only show if first entry or different company -->
						{#if index === 0 || work[index - 1].company !== job.company}
							<div
								class="from-vasco-700 to-vasco-800 relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br shadow-lg"
							>
								{#if job.logo}
									<img
										src={job.logo}
										alt="{job.company} logo"
										class="h-10 w-10 rounded-full object-cover"
									/>
								{:else}
									<!-- Fallback icon -->
									<div
										class="bg-vasco-700 flex h-10 w-10 items-center justify-center rounded-full text-white"
									>
										<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
											<path
												d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"
											/>
										</svg>
									</div>
								{/if}
							</div>
						{:else}
							<!-- Empty space to maintain alignment when same company -->
							<div class="h-16 w-16 flex-shrink-0"></div>
						{/if}

						<!-- Content -->
						<div class="ml-6 flex-1">
							<div class="mt-4 flex flex-col sm:flex-row sm:items-start sm:justify-between">
								<div class="mb-1 sm:mb-0">
									<h3 class="text-lg font-semibold text-gray-800">{job.position}</h3>
									<p class=" text-sm font-medium">{job.company}</p>
									<p class="text-xs text-gray-500">{job.location}</p>
								</div>
								<span class="flex items-center text-sm text-gray-500">
									<svg class="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
										<path
											fill-rule="evenodd"
											d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
											clip-rule="evenodd"
										/>
									</svg>
									{#if job.endDate && new Date(job.startDate).getFullYear() === new Date(job.endDate).getFullYear()}
										{new Date(job.startDate).getFullYear()}
									{:else}
										{new Date(job.startDate).getFullYear()} -
										{job.endDate ? new Date(job.endDate).getFullYear() : 'Presente'}
									{/if}
								</span>
							</div>
							{#if job.summary}
								<p class="text-sm leading-relaxed text-gray-600">{job.summary}</p>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</section>

		{#if projects && projects.length > 0}
			<section class="projects">
				<h2>Projetos em Destaque</h2>
				{#each projects as project, i (i)}
					<div class="project mb-6">
						<div class="mb-2 flex flex-col sm:flex-row sm:items-start sm:justify-between">
							<h3 class="mb-1 text-lg font-semibold text-gray-800 sm:mb-0">
								{project.displayName}
							</h3>
							<div class="flex gap-3 text-sm">
								{#if project.website}
									<a
										href={project.website}
										target="_blank"
										rel="noopener noreferrer"
										class="text-blue-600 hover:text-blue-800 hover:underline"
									>
										View Live
									</a>
								{/if}
								{#if project.githubUrl}
									<a
										href={project.githubUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="text-blue-600 hover:text-blue-800 hover:underline"
									>
										GitHub
									</a>
								{/if}
							</div>
						</div>
						<p class="text-sm leading-relaxed text-gray-600">{project.description}</p>
					</div>
				{/each}
			</section>
		{/if}

		<section class="skills">
			<h2>Competências Profissionais</h2>
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{#each sortedSkills as skill, i (i)}
					<div
						class="flex items-baseline justify-between border-b border-dotted border-gray-300 pb-1"
					>
						<span class="text-sm font-medium text-gray-800">{skill.name}</span>
						{#if skill.yearsOfExperience}
							<span class="text-xs text-gray-500">
								{skill.yearsOfExperience}
								{skill.yearsOfExperience === 1 ? 'year' : 'years'}
							</span>
						{/if}
					</div>
				{/each}
			</div>
		</section>

		{#if accomplishments && accomplishments.length > 0}
			<section class="accomplishments">
				<h2>Certificados e Conquistas Pessoais</h2>
				{#each accomplishments as accomplishment, i (i)}
					<div class="mb-6">
						<div class="mb-2 flex flex-col sm:flex-row sm:items-start sm:justify-between">
							<div class="mr-4 mb-1 flex items-baseline gap-2 sm:mb-0">
								<h3 class="text-lg font-semibold text-gray-800">
									{accomplishment.title}
									{#if accomplishment.link}
										<a
											href={accomplishment.link}
											target="_blank"
											rel="noopener noreferrer"
											class="text-vasco-800 hover:text-vasco-800 text-sm font-normal whitespace-nowrap hover:underline"
										>
											Ver Certificado
										</a>
									{/if}
								</h3>
							</div>
							<span class="text-sm text-gray-500">
								{#if accomplishment.startDate && accomplishment.endDate}
									{new Date(accomplishment.startDate).getFullYear()} - {new Date(
										accomplishment.endDate
									).getFullYear()}
								{:else if accomplishment.startDate}
									{new Date(accomplishment.startDate).getFullYear()}
								{:else if accomplishment.endDate}
									{new Date(accomplishment.endDate).getFullYear()}
								{/if}
							</span>
						</div>
						<p class="text-sm leading-relaxed text-gray-600">{accomplishment.description}</p>
						{#if accomplishment.issuer}
							<p class="mt-1 text-xs text-gray-500">Emitido por: {accomplishment.issuer}</p>
						{/if}
					</div>
				{/each}
			</section>
		{/if}

		<section class="education">
			<h2>Educação</h2>
			<div class="relative">
				<!-- Timeline line -->
				<div
					class="from-vasco-700 via-vasco-800 to-vasco-700 absolute top-0 bottom-0 left-8 w-0.5 bg-gradient-to-b"
				></div>

				{#each education as edu, index (index)}
					<div class="relative mb-2 flex items-start">
						<!-- Timeline dot/logo - only show if first entry or different institution -->
						{#if index === 0 || education[index - 1].institution !== edu.institution}
							<div
								class="from-vasco-700 to-vasco-800 relative z-10 flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br shadow-lg"
							>
								{#if edu.logo}
									<img
										src={edu.logo}
										alt="{edu.institution} logo"
										class="h-10 w-10 rounded-full object-cover"
									/>
								{:else}
									<!-- Fallback icon -->
									<div
										class="bg-vasco-700 flex h-10 w-10 items-center justify-center rounded-full text-white"
									>
										<svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
											<path
												d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"
											/>
										</svg>
									</div>
								{/if}
							</div>
						{:else}
							<!-- Empty space to maintain alignment when same institution -->
							<div class="h-16 w-16 flex-shrink-0"></div>
						{/if}

						<!-- Content -->
						<div class="ml-6 flex-1">
							<div class="mt-4 flex flex-col sm:flex-row sm:items-start sm:justify-between">
								<div class="mb-1 sm:mb-0">
									<h3 class="text-lg font-semibold text-gray-800">{edu.institution}</h3>
									<p class=" text-sm font-medium">
										{edu.area}
										{edu.studyType ? `- ${edu.studyType}` : ''}
									</p>
									{#if edu.activities}
										<p class="text-xs text-gray-500">{edu.activities}</p>
									{/if}
								</div>
								<span class="flex items-center text-sm text-gray-500">
									<svg class="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
										<path
											fill-rule="evenodd"
											d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
											clip-rule="evenodd"
										/>
									</svg>
									{#if edu.start?.year && edu.end?.year}
										{edu.start.year} - {edu.end.year}
									{:else}
										{edu.end?.year || ''}
									{/if}
								</span>
							</div>
							{#if edu.gpa}
								<div class="mt-1">
									<span
										class="bg-vasco-700 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
									>
										{edu.gpa}
									</span>
								</div>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</section>

		<!-- References (compact) -->
		<section class="references">
			<h2>Referências</h2>
			{#if references && references.length > 0}
				<div class="references-list">
					{#each references as ref, i (i)}
						<div class="reference-item">
							<strong>{ref.name}</strong>
							{#if ref.relationship}<span class="ref-rel"> – {ref.relationship}</span>{/if}
							{#if ref.contact}<span class="ref-contact"> | {ref.contact}</span>{/if}
							{#if ref.email && !ref.contact}<span class="ref-contact"> | {ref.email}</span>{/if}
							{#if ref.phone}<span class="ref-contact"> | {ref.phone}</span>{/if}
						</div>
					{/each}
				</div>
			{:else}
				<p class="text-xs text-gray-500">Disponíveis mediante pedido.</p>
			{/if}
		</section>
	</main>
</div>

<style>
	.ines-cv :global(:is(h1, h2, .font-display)) {
		font-family: 'Fraunces', Georgia, serif;
		font-variation-settings:
			'opsz' 144,
			'SOFT' 50;
		letter-spacing: -0.02em;
	}

	/* Ines CV color theme - yellow/gold instead of blue */
	.ines-cv {
		--color-vasco-100: #fffde7;
		--color-vasco-200: #fff9c4;
		--color-vasco-300: #fff59d;
		--color-vasco-400: #fff176;
		--color-vasco-500: #ffee58;
		--color-vasco-600: #ffeb3b;
		--color-vasco-700: #fdd835;
		--color-vasco-800: #fbc02d;
		--color-vasco-900: #f9a825;
		border-left: 4px solid var(--color-vasco-700);
		padding-left: 1rem;
	}

	.ines-cv :global(header) {
		border-bottom: none;
		padding-bottom: 0;
	}

	.ines-cv :global(.avatar) {
		width: 120px;
		height: 120px;
		border-radius: 15%;
		border: 2px solid var(--color-vasco-200);
	}

	.ines-cv :global(h2) {
		border-bottom: 2px solid var(--color-vasco-700);
	}

	.ines-cv :global(.company) {
		color: var(--color-vasco-700);
	}

	.ines-cv :global(.job-title-group span::before) {
		color: var(--color-vasco-800);
	}

	.ines-cv :global(.skill-item) {
		border-bottom: 1px dotted var(--color-vasco-700);
	}

	.ines-cv :global(.contact-item a) {
		color: var(--color-vasco-800);
	}

	.ines-cv :global(.contact-item a:hover) {
		text-decoration: underline;
	}

	/* References section */
	.ines-cv :global(.references) {
		margin-top: 0.5rem;
		font-size: 11px;
	}

	.ines-cv :global(.references h2) {
		font-size: 14px;
		margin: 0 0 0.4rem;
		padding: 0 0 0.25rem;
		border-bottom: 1px solid var(--color-vasco-700);
	}

	.ines-cv :global(.references-list) {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.ines-cv :global(.reference-item) {
		line-height: 1.2;
	}

	.ines-cv :global(.reference-item .ref-contact),
	.ines-cv :global(.reference-item .ref-rel) {
		color: #555;
		font-weight: 400;
		font-size: 10px;
	}

	@media print {
		.ines-cv {
			border-left: none;
			padding-left: 0;
		}

		.ines-cv :global(a) {
			color: var(--color-vasco-900) !important;
		}

		/* Override global styles - allow page breaks between sections */
		.ines-cv :global(section) {
			page-break-inside: auto !important;
			break-inside: auto !important;
			margin-bottom: 0.5cm !important;
		}

		/* Block flow so Chrome can break between sections, and let the timelines
		   split between entries instead of jumping whole to the next page. */
		.ines-cv :global(main) {
			display: block;
		}

		.ines-cv :global(.experience > div),
		.ines-cv :global(.education > div) {
			break-inside: auto !important;
		}

		.ines-cv :global(.education) {
			break-inside: avoid;
		}

		/* Chrome rasterises box-shadows into the PDF, and macOS Preview draws them as grey squares. */
		.ines-cv :global(.shadow-lg) {
			box-shadow: none;
		}

		/* Keep individual items from breaking */
		.ines-cv :global(.experience > div > div),
		.ines-cv :global(.education > div > div) {
			page-break-inside: avoid;
			break-inside: avoid;
		}

		.ines-cv :global(.references) {
			margin-top: 0.3cm !important;
			font-size: 9pt;
		}

		.ines-cv :global(.references h2) {
			font-size: 11pt;
			margin-bottom: 4px;
			border-bottom-width: 1px;
		}

		.ines-cv :global(.reference-item) {
			font-size: 8.5pt;
		}
	}
</style>
