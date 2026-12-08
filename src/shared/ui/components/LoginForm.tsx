import { Button, Form, Input, Spin, type FormProps } from 'antd'
import Text from 'antd/es/typography/Text';
import { getErrorMessage } from '../../helpers';
import { useNavigate } from 'react-router-dom';
import { routes } from '../../config';
import { useLoginMutation } from '../../api';
import type { LoginFormType } from '../../model';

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
    <>
      {isLoading  ?
        <Spin size="large" />
        :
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
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input placeholder='username' />
          </Form.Item>

          <Form.Item<LoginFormType>
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password placeholder='password' />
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
