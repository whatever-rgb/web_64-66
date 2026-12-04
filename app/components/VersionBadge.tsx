// app/components/VersionBadge.tsx
import type { GameVersion } from '~/types'

type Props = {
	version: Pick<GameVersion, 'version_code'>
	verifiedAt: string
	isOutdated?: boolean
}

function formatDate(iso: string): string {
	return new Date(iso).toLocaleDateString('ru-RU', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	})
}

export function VersionBadge({
	version,
	verifiedAt,
	isOutdated = false,
}: Props) {
	return (
		<div className='inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs'>
			<span className='rounded-chip border border-line bg-coal-700 px-1.5 py-0.5 tabular-nums text-bone-100'>
				Версия {version.version_code}
			</span>
			<span className='text-bone-500'>
				проверено <time dateTime={verifiedAt}>{formatDate(verifiedAt)}</time>
			</span>
			{isOutdated && (
				<span className='rounded-chip bg-ember-400/15 px-1.5 py-0.5 font-semibold text-ember-300'>
					Устарела
				</span>
			)}
		</div>
	)
}
