import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
	index('routes/home.tsx'),
	route('heroes', 'routes/heroes.tsx'),
	route('heroes/:slug', 'routes/hero.tsx'),
	route('items', 'routes/items.tsx'),
	route('updates', 'routes/updates.tsx'),
	route('builds', 'routes/builds.tsx'),
	route('reference', 'routes/reference.tsx'),
	route('cabinet', 'routes/cabinet.tsx'),
	route('login', 'routes/login.tsx'),
	route('signup', 'routes/signup.tsx'),
] satisfies RouteConfig
