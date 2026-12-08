import { Navigate, Route, Routes } from 'react-router-dom'
import { appRoutes, openRoutes } from './appRoutes'
import { routes } from '../../shared/config';
import { PrivateRoute } from './PrivateRoute';

type RoutesType = typeof appRoutes

const renderRoutes = (routeList: RoutesType) => {
  return routeList.map((item) => (
    <Route key={item.path} path={item.path} element={item.element} />
  ));
};

export function AppRouter() {
  return (
    <Routes>
      <Route element={<PrivateRoute />}>{renderRoutes(appRoutes)}</Route>

      {openRoutes.map(item => 
        <Route key={item.path} path={item.path} element={item.element} />
      )}

      <Route path="*" element={<Navigate to={routes.ERROR} replace />} />
    </Routes>
  )
}
