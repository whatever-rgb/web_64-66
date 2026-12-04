import { DatabaseSync } from 'node:sqlite'
import { readFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const dir = dirname(fileURLToPath(import.meta.url))
const dbPath = join(dir, 'wikilock.db')

rmSync(dbPath, { force: true })
const db = new DatabaseSync(dbPath)
db.exec('PRAGMA foreign_keys = ON;')
db.exec(readFileSync(join(dir, 'schema.sql'), 'utf8'))
db.exec(readFileSync(join(dir, 'seed.sql'), 'utf8'))

const bad = db
	.prepare(
		`SELECT h.id FROM heroes h
     LEFT JOIN abilities a ON a.hero_id = h.id
     GROUP BY h.id HAVING COUNT(a.id) <> 4`,
	)
	.all()
if (bad.length > 0) {
	console.error('Ошибка: у героев не 4 способности:', bad)
	process.exit(1)
}

const fk = db.prepare('PRAGMA foreign_key_check').all()
if (fk.length > 0) {
	console.error('Ошибка внешних ключей:', fk)
	process.exit(1)
}

const tables = db
	.prepare(
		"SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
	)
	.all()
for (const { name } of tables) {
	const { n } = db.prepare(`SELECT COUNT(*) AS n FROM ${name}`).get()
	console.log(`${name}: ${n}`)
}
console.log(`Готово: ${tables.length} таблиц, db/wikilock.db создан.`)
db.close()
