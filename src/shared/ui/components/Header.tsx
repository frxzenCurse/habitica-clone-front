import { Menu, type MenuProps } from "antd"
import { NavLink, useLocation } from "react-router-dom";
import { routes } from "../../config";

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
  {
    key: '/',
    label: (
      <NavLink to={routes.MAIN}>Главная</NavLink>
    ),
  },
  {
    key: '/statistics',
    label: (
      <NavLink to={routes.STATISTICS}>Статистика</NavLink>
    ),
  },
];

export const Header = () => {
  const location = useLocation()

  return (
    <div className="px-10 py-3">
      <Menu 
        selectedKeys={[location.pathname]}
        mode="horizontal" 
        items={items} 
      />
    </div>
  )
}
