import logo from '../../../assets/logo.svg'  // import img x Vite
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from '@/components/ui/button'


const LoginPage = () => {

    return (

        <>

            <img src={logo} alt="logo fimm"></img>

            <h1>
                <span className='yellow-400'>Queue</span>
                <span className='orange-500'>Management</span>
                <span className='fuchsia-600'>System</span>
            </h1>

            <InputOTP maxLength={6}>
                <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                </InputOTPGroup>
            </InputOTP>

            <Button>Invia</Button>

        </>

    )
}


export default LoginPage;