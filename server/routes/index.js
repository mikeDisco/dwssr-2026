import HomeRouter from '../modules/home/home.routes.js';
import diagRouter from '../modules/diagnostics/diagnostics.routers.js';
import UsersRouter from '../modules/users/users.routes.js';

const domainRoutes = [
  { basePath: '/', router: HomeRouter },
  { basePath: '/users', router: UsersRouter },
  {
    basePath: '/',
    router: diagRouter,
    enabled: process.env.NODE_ENV !== 'production',
  },
];

export default function addRoutes(app) {
  domainRoutes
    .filter(({ enabled = true }) => enabled)
    .forEach(({ basePath, router }) => {
      app.use(basePath, router);
    });
}