import logo from '@/assets/logo.svg';
import LoginForm from '../components/LoginForm';
import title from '@/assets/Queue Management System.svg'

const LoginPage = () => {
  return (
    <>
    <div className="flex flex-col h-screen">
      <img src={logo} alt="logo fimm" className="w-[150px] mt-4" />

      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="mb-8">
          <img src={title} alt="Queue Management System" className='w-180'/>
        </div>

        <LoginForm />
      </div>
    </div>
    </>
  );
};

export default LoginPage;
