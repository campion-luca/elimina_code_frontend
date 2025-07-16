import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
  } from "@/components/ui/input-otp";
  import { Button } from "@/components/ui/button";
  import { useLogin } from "../hooks/useLogin";
  
  const LoginForm = () => {
    const { chiamata, setChiamata, handleSubmit } = useLogin();
  
    return (
      <>
        <div className="mt-[80px]">
          <InputOTP maxLength={6} value={chiamata} onChange={setChiamata}>
            {[0, 1, 2, 3, 4, 5].map((index, i) => (
              <InputOTPGroup key={index}>
                <InputOTPSlot index={index} />
                {i < 5 && <InputOTPSeparator />}
              </InputOTPGroup>
            ))}
          </InputOTP>
        </div>
  
        <Button variant="outline" className="mt-[40px]" onClick={handleSubmit}>
          Invia
        </Button>
      </>
    );
  };
  
  export default LoginForm;
  