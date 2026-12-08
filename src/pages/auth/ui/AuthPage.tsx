import { Tabs, type TabsProps } from "antd"
import { LoginForm, RegistrationForm } from "../../../shared/ui";

const items: TabsProps['items'] = [
  {
    key: '1',
    label: 'Логин',
    children: <LoginForm />,
  },
  {
    key: '2',
    label: 'Регистрация',
    children: <RegistrationForm />,
  }
];


export const AuthPage = () => {
  return (
    <Tabs defaultActiveKey="1" items={items} centered />
  )
}

