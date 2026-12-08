import { Button, Form, Input, Spin, type FormProps } from 'antd'
import Text from 'antd/es/typography/Text';
import { getErrorMessage } from '../../helpers';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../config';
import type { RegistrationFormType } from '../../model';
import { useRegisterMutation } from '../../api';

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
    <>
      {isLoading  ?
        <Spin size="large" />
        :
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
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input placeholder='username' />
          </Form.Item>

          <Form.Item<RegistrationFormType>
            name="email"
            rules={[
              { type: 'email', message: 'The input is not valid E-mail!' },
              { required: true, message: 'Please input your email!' },
            ]}
          >
            <Input placeholder='email' />
          </Form.Item>

          <Form.Item<RegistrationFormType>
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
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
      }
      {error && 
        <Text style={{textAlign: 'center', display: 'block'}} type='danger'>{getErrorMessage(error)}</Text>}
    </>
  )
}
