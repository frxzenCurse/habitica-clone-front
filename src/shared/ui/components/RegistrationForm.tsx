import { Button, Form, Input, type FormProps } from 'antd'
import { useNavigate } from 'react-router-dom';
import { routes } from '../../config';
import type { RegistrationFormType } from '../../model';
import { useRegisterMutation } from '../../api';
import { RequestContainer } from './RequestContainer';

export const RegistrationForm = () => {

  const [form] = Form.useForm();
  const [register, { isLoading, error }] = useRegisterMutation()
  const navigate = useNavigate()

  const onFinish: FormProps<RegistrationFormType>['onFinish'] = async (values) => {
    try {
      await register({
        ...values, 
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }).unwrap();
      navigate(routes.MAIN)
    } catch (e) {
      console.log(e)
    }
  };

  return (
    <RequestContainer isLoading={isLoading} error={error}>
      <Form
        form={form}
        name="register"
        style={{ maxWidth: 600, margin: "30px auto 0" }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item<RegistrationFormType>
          name="username"
          rules={[
            { required: true, message: 'Пожалуйста введите ваше имя пользователя!' },
            { min: 5, message: 'Имя пользователя не может быть меньше 5 символов'},
            { max: 14, message: 'Имя пользователя не может быть больше 14 символов' }
          ]}
        >
          <Input placeholder='username' />
        </Form.Item>

        <Form.Item<RegistrationFormType>
          name="email"
          rules={[
            { type: 'email', message: 'Некорректная почта!' },
            { required: true, message: 'Пожалуйста введите вашу почту!' },
            { max: 20, message: 'Почта не может быть больше 20 символов' }
          ]}
        >
          <Input placeholder='email' />
        </Form.Item>

        <Form.Item<RegistrationFormType>
          name="password"
          rules={[
            { required: true, message: 'Пожалуйста введи ваш пароль!' },
            { min: 6, message: 'Пароль не может быть короче 6 символов' },
            { max: 14, message: 'Пароль не может быть больше 14 символов' }
          ]}
        >
          <Input.Password placeholder='password' />
        </Form.Item>

        <Form.Item<RegistrationFormType>
          name="confirm"
          dependencies={['password']}
          rules={[
            { required: true, message: 'Please confirm your password!' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('Введенные пароли не совпадают!'));
              },
            }),
          ]}
        >
          <Input.Password placeholder='confirm password' />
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
