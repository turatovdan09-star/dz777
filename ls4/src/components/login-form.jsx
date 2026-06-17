import { Button, Form, Input } from "antd";
import { useLoginMutation } from "../store/auth-store";

export const LoginForm = () => {
  const { mutate, isPending } = useLoginMutation();

  const login = (values) => {
    mutate(values);
  };

  return (
    <Form
      layout="vertical"
      className="auth-form"
      onFinish={login}
      autoComplete="off"
    >
      <Form.Item
        label="Login or Email"
        name="loginOrEmail"
        rules={[{ required: true, message: "Введите login или email" }]}
      >
        <Input placeholder="Login or Email" disabled={isPending} />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[
          { required: true, message: "Введите пароль" },
          { min: 6, message: "Минимум 6 символов" },
        ]}
      >
        <Input.Password placeholder="******" disabled={isPending} />
      </Form.Item>

      <Button
        block
        htmlType="submit"
        loading={isPending}
        type="primary"
      >
        Login
      </Button>
    </Form>
  );
};
