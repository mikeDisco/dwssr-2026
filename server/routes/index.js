import HomeRouter from '../modules/home/home.routes.js';
import diagRouter from '../modules/diagnostics/diagnostics.routers.js';
import UsersRouter from '../modules/users/users.routes.js';

export default function addRoutes(app) {
  app.use('/', HomeRouter);
  app.use('/users', UsersRouter);

  if (process.env.NODE_ENV !== 'production') {
    app.use('/', diagRouter);
  }
}