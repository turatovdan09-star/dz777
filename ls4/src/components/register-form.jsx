import { Button, Form, Input } from "antd";
import { useRegisterMutation } from "../store/auth-store";

export const RegisterForm = () => {
  const [form] = Form.useForm();
  const { mutate, isPending } = useRegisterMutation();

  const register = (values) => {
    mutate(values);
  };

  return (
    <Form
      form={form}
      layout="vertical"
      className="auth-form"
      onFinish={register}
      autoComplete="off"
    >
      <Form.Item
        label="Login"
        name="login"
        rules={[
          { required: true, message: "Введите login" },
          { min: 3, message: "Минимум 3 символа" },
        ]}
      >
        <Input placeholder="Login" disabled={isPending} />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: "Введите email" },
          { type: "email", message: "Введите корректный email" },
        ]}
      >
        <Input placeholder="email@example.com" disabled={isPending} />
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
        Register
      </Button>
    </Form>
  );
};
