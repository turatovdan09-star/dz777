import { useSearchParams } from "react-router-dom";
import { LoginForm } from "../components/login-form";
import { RegisterForm } from "../components/register-form";

export const Auth = () => {
  const [params, setParams] = useSearchParams();
  const page = params.get("page") || "login";
  const isLoginPage = page === "login";

  return (
    <div>
      <h1>{isLoginPage ? "Login" : "Register"}</h1>
      {isLoginPage ? <LoginForm /> : <RegisterForm />}
      <p onClick={() => setParams({ page: isLoginPage ? "register" : "login" })}>
        {isLoginPage ? "No account? Register" : "Already have an account? Login"}
      </p>
    </div>
  );
};
