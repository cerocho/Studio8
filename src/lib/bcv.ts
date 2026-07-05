export interface BcvRate {
	rate: number;
	updatedAt: string | null;
	source: 'live' | 'fallback';
}

const FALLBACK: BcvRate = {
	rate: 652.9726,
	updatedAt: null,
	source: 'fallback',
};

let cached: { data: BcvRate; ts: number } | null = null;
const TTL_MS = 30 * 60 * 1000;

export async function getBcvRate(): Promise<BcvRate> {
	if (cached && Date.now() - cached.ts < TTL_MS) return cached.data;

	try {
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 4000);
		const res = await fetch('https://ve.dolarapi.com/v1/dolares/oficial', {
			signal: controller.signal,
			headers: { accept: 'application/json' },
		});
		clearTimeout(timeout);
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const json = (await res.json()) as {
			promedio?: number;
			venta?: number | null;
			compra?: number | null;
			fechaActualizacion?: string;
		};
		const rate = json.promedio ?? json.venta ?? json.compra ?? null;
		if (!rate || rate <= 0) throw new Error('Invalid rate');
		const data: BcvRate = {
			rate,
			updatedAt: json.fechaActualizacion ?? null,
			source: 'live',
		};
		cached = { data, ts: Date.now() };
		return data;
	} catch {
		return FALLBACK;
	}
}

export function formatUsd(value: number): string {
	return `$${value.toFixed(2).replace('.', ',')}`;
}

export function formatVes(usd: number, rate: number): string {
	const total = usd * rate;
	return `Bs ${total.toLocaleString('es-VE', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	})}`;
}

export function formatRateDate(iso: string | null): string {
	if (!iso) return '';
	try {
		const d = new Date(iso);
		return d.toLocaleDateString('es-VE', { day: '2-digit', month: '2-digit', year: 'numeric' });
	} catch {
		return '';
	}
}
