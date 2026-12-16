import { Button, Form, Input, type FormProps } from 'antd'
import { useNavigate } from 'react-router-dom';
import { routes } from '../../config';
import { useLoginMutation } from '../../api';
import type { LoginFormType } from '../../model';
import { RequestContainer } from './RequestContainer';

export const LoginForm = () => {

  const [form] = Form.useForm();
  const [login, {isLoading, error}] = useLoginMutation()
  const navigate = useNavigate()

  const onFinish: FormProps<LoginFormType>['onFinish'] = async (values) => {
    try {
      await login(values).unwrap();
      navigate(routes.MAIN)
    } catch (e) {
      console.log(e)
    }
  };

  return (
    <RequestContainer isLoading={isLoading} error={error}>
      <Form
        form={form}
        name="login"
        style={{ maxWidth: 600, margin: "30px auto 0" }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item<LoginFormType>
          name="username"
          rules={[
            { required: true, message: 'Пожалуйста введите ваше имя пользователя!' },
            { min: 5, message: 'Имя пользователя не может быть меньше 5 символов'},
            { max: 14, message: 'Имя пользователя не может быть больше 14 символов' }
          ]}
        >
          <Input placeholder='username' />
        </Form.Item>

        <Form.Item<LoginFormType>
          name="password"
          rules={[
            { required: true, message: 'Пожалуйста введи ваш пароль!' },
            { min: 6, message: 'Пароль не может быть короче 6 символов' },
            { max: 14, message: 'Пароль не может быть больше 14 символов' }
          ]}
        >
          <Input.Password placeholder='password' />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </RequestContainer>
  )
}
