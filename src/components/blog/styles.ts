const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2';

export const linkClass = `font-medium text-blue-800 underline underline-offset-4 hover:text-blue-950 ${focusRing}`;

export const cardLinkClass = `hover:text-blue-800 ${focusRing}`;

export const primaryButtonClass = `inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-blue-800 px-5 py-3 font-semibold text-white transition hover:bg-blue-900 ${focusRing}`;

export const secondaryButtonClass = `inline-flex min-h-11 items-center justify-center rounded-md border border-blue-800 bg-white px-5 py-3 font-semibold text-blue-800 transition hover:bg-blue-50 ${focusRing}`;

export const fieldClass = `mt-2 min-h-11 w-full rounded-md border border-slate-400 bg-white px-3 py-2 text-slate-900 ${focusRing}`;

export const toolClass = 'mt-5 rounded-lg border border-slate-300 bg-white p-4 sm:p-6';
