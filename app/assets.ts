import { heroes, abilities } from '~/data/heroes'
import { items } from '~/data/items'

const images = import.meta.glob<string>('./assets/**/*.png', {
	eager: true,
	query: '?url',
	import: 'default',
})

const renders = import.meta.glob<string>('./assets/heroes/renders/*.webp', {
	eager: true,
	query: '?url',
	import: 'default',
})

function assetPath(path: string): string {
	const image = images[`./assets/${path}`]
	if (!image) throw new Error(`Изображение не найдено: ${path}`)
	return image
}

export function heroImage(slug: string): string {
	const hero = heroes.find(h => h.slug === slug)
	if (!hero) throw new Error(`Герой не найден: ${slug}`)
	return assetPath(hero.image)
}

export function itemImage(slug: string): string {
	const item = items.find(i => i.slug === slug)
	if (!item) throw new Error(`Предмет не найден: ${slug}`)
	return assetPath(item.image)
}

export function abilityImage(slug: string, slot: number): string {
	const hero = heroes.find(h => h.slug === slug)
	const ability = abilities.find(a => a.hero_id === hero?.id && a.slot === slot)
	if (!ability) throw new Error(`Способность не найдена: ${slug}/${slot}`)
	return assetPath(ability.image)
}

export function heroRender(slug: string): string {
	const hero = heroes.find(h => h.slug === slug)
	if (!hero) throw new Error(`Герой не найден: ${slug}`)
	const name = hero.name_en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
	return renders[`./assets/heroes/renders/${name}.webp`] ?? heroImage(slug)
}
