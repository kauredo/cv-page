<script lang="ts">
	import { onMount } from 'svelte';
	import { writable } from 'svelte/store';
	import { page } from '$app/state';
	import Badge from './shared/Badge.svelte';
	export const darkModeStore = writable(false);

	const isActive = (path: string) => page.url.pathname.startsWith(path);

	let darkMode = false;

	onMount(() => {
		const savedDarkMode = localStorage.getItem('darkMode');
		darkMode =
			savedDarkMode !== null
				? savedDarkMode === 'true'
				: window.matchMedia('(prefers-color-scheme: dark)').matches;

		darkModeStore.set(darkMode);

		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleChange = (e: MediaQueryListEvent) => {
			if (localStorage.getItem('darkMode') === null) {
				darkMode = e.matches;
				updateDarkMode(darkMode);
				darkModeStore.set(darkMode);
			}
		};

		mediaQuery.addEventListener('change', handleChange);

		return () => {
			mediaQuery.removeEventListener('change', handleChange);
		};
	});

	function toggleDarkMode() {
		darkMode = !darkMode;
		updateDarkMode(darkMode);
		localStorage.setItem('darkMode', darkMode.toString());
		darkModeStore.set(darkMode);
	}

	function updateDarkMode(isDark: boolean) {
		if (isDark) {
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	}
</script>

<header
	class="sticky top-0 z-20 border-b border-slate-900/10 bg-white/80 pt-[env(safe-area-inset-top)] backdrop-blur-md dark:border-white/10 dark:bg-slate-950/80 print:hidden"
>
	<nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
		<a
			href="/"
			class="group focus-visible:ring-vasco-500 flex items-center rounded-md focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-white focus-visible:outline-none dark:focus-visible:ring-offset-slate-950"
		>
			<Badge class="h-8 w-auto transition-opacity group-hover:opacity-70" />
			<span class="sr-only">Vasco Kaufmann Figueiredo, home</span>
		</a>

		<div class="flex items-center gap-0.5 sm:gap-2 md:gap-3">
			{#each [{ href: '/projects', label: 'Projects' }, { href: '/cv', label: 'CV' }, { href: '/contact', label: 'Contact' }] as link (link.href)}
				<a
					href={link.href}
					aria-current={isActive(link.href) ? 'page' : undefined}
					class="eyebrow group hover:text-hoop-600 active:text-hoop-700 focus-visible:ring-vasco-500 dark:hover:text-hoop-400 dark:active:text-hoop-300 relative inline-flex items-center gap-2 rounded-md px-1.5 py-2.5 text-slate-700 transition-colors focus-visible:ring-2 focus-visible:outline-none sm:px-3 dark:text-slate-300"
				>
					{link.label}
					<span
						class="bg-vasco-500/0 group-hover:bg-hoop-500 group-active:bg-hoop-500 h-px w-3 transition-all max-[359px]:hidden"
						aria-hidden="true"
					></span>
					{#if isActive(link.href)}
						<!-- The current page's triangle; the view transition springs it between links -->
						<svg
							class="fill-hoop-500 absolute bottom-0 left-[calc(50%-0.75rem)] h-2 w-[7px]"
							style="view-transition-name: nav-marker"
							viewBox="0 0 268 330"
							aria-hidden="true"
						>
							<path d="M0 330H268L130 0Z" />
						</svg>
					{/if}
				</a>
			{/each}

			<button
				on:click={toggleDarkMode}
				class="focus-visible:ring-vasco-500 ml-1 rounded-full p-2.5 text-slate-600 transition-[background-color,color,transform] duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:outline-none active:scale-95 active:bg-slate-200 motion-reduce:transform-none dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white dark:active:bg-slate-700"
				aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
			>
				{#if darkMode}
					<svg
						class="h-5 w-5"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
						/>
					</svg>
				{:else}
					<svg
						class="h-5 w-5"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.5"
							d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
						/>
					</svg>
				{/if}
			</button>
		</div>
	</nav>
</header>
