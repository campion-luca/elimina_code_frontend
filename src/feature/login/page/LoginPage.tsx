import logo from '@/assets/logo.svg';
import LoginForm from '../components/LoginForm';

const LoginPage = () => {
  return (
    <>
      <img src={logo} alt="logo fimm" />

      <div className="flex items-center min-h-screen flex-col mt-[100px]">
        <div className="flex items-start justify-center flex-col leading-none">
          <p className="text-yellow-400 text-[150px] font-bold">Queue</p>
          <p className="text-orange-500 text-[150px] font-bold">Management</p>
          <p className="text-fuchsia-600 text-[150px] font-bold">System</p>
        </div>

        <LoginForm />
      </div>
    </>
  );
};

export default LoginPage;
