export type ProductType =
	| 'papel'
	| 'bobina'
	| 'dtf'
	| 'sublimacion'
	| 'tinta'
	| 'otros';

export interface Product {
	id: string;
	name: string;
	price: number;
	type: ProductType;
}

export const productTypes: { value: ProductType; label: string }[] = [
	{ value: 'papel', label: 'Papel' },
	{ value: 'bobina', label: 'Bobina' },
	{ value: 'dtf', label: 'DTF' },
	{ value: 'sublimacion', label: 'Sublimación' },
	{ value: 'tinta', label: 'Tinta' },
	{ value: 'otros', label: 'Otros' },
];

export const products: Product[] = [
	{ id: '1', name: 'PAPEL A4 230G X 200', price: 2.53, type: 'papel' },
	{ id: '2', name: 'PAPEL A4 135GX20', price: 2.8, type: 'papel' },
	{ id: '3', name: 'PAPEL STICK A4 135X20', price: 3.84, type: 'papel' },
	{ id: '4', name: 'PAPEL A3 230GX10', price: 5.5, type: 'papel' },
	{ id: '5', name: 'PAPEL A3 STICK 135GX10', price: 13.82, type: 'papel' },
	{ id: '6', name: 'PAPEL IMAN A4 X10U', price: 7.52, type: 'papel' },
	{ id: '7', name: 'PAPEL A4 250G DOUBLE SIDE', price: 3.45, type: 'papel' },
	{ id: '8', name: 'PAPEL A4 300G DOUBLE SIDE', price: 6.14, type: 'papel' },
	{ id: '9', name: 'SUBLIMATION A4 X 100', price: 7.82, type: 'sublimacion' },
	{ id: '10', name: 'SUBLIMATION A3 X 100', price: 23.27, type: 'sublimacion' },
	{ id: '11', name: 'BOBINA 610MMX30M 200G', price: 42.0, type: 'bobina' },
	{ id: '12', name: 'DTF 60CMx100M', price: 105.76, type: 'dtf' },
	{ id: '13', name: 'DTF 30CMx100M', price: 52.88, type: 'dtf' },
	{ id: '14', name: 'PAPEL A4 230G DOUBLE SIDE', price: 2.72, type: 'papel' },
	{ id: '15', name: 'BOBINA 610mm x30M Sticker', price: 57.5, type: 'bobina' },
	{ id: '16', name: 'Rollo de punto 57x40', price: 0.55, type: 'papel' },
	{ id: '17', name: 'Tinta Jojo pack', price: 4.28, type: 'tinta' },
	{ id: '18', name: 'Papel mate fotográfico 180g', price: 6.9, type: 'papel' },
	{ id: '19', name: 'Papel mate fotográfico 230g', price: 8.05, type: 'papel' },
	{ id: '20', name: 'Plastificar carnet', price: 2.87, type: 'otros' },
];

export const company = {
	name: 'STUDIO8',
	tagline: 'Paper Lab',
	established: '2025',
	whatsapp: '584142953962',
	whatsappMessage: 'Hola, me interesa conocer sus productos.',
	mercadolibre: 'https://www.mercadolibre.com.ve/pagina/studio8',
	description:
		'Studio8 es un laboratorio de papel especializado en productos de alta calidad para impresión, sublimación y DTF. Trabajamos con marcas reconocidas como Jojo para ofrecer materiales confiables a precios competitivos.',
	note: 'Todos los precios están expresados en moneda dólar (USD). Productos de alta calidad.',
	footer: 'Grupo8: crafted in our studio.',
};

export function formatPrice(price: number): string {
	return `$${price.toFixed(2).replace('.', ',')}`;
}

export function formatPriceVes(usd: number, rate: number): string {
	return `Bs ${(usd * rate).toLocaleString('es-VE', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	})}`;
}

export function getTypeLabel(type: ProductType): string {
	return productTypes.find((t) => t.value === type)?.label ?? type;
}
