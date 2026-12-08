import { Navigate, Outlet } from 'react-router-dom';
import { getFromLocalStorage } from '../../shared/helpers';
import { routes } from '../../shared/config';

export const PrivateRoute = () => {
  const token = getFromLocalStorage('access_token');
  return token ? <Outlet /> : <Navigate to={routes.AUTH} />;
}
