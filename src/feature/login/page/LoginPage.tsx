import logo from '../../../assets/logo.svg'  // import img x Vite
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp"
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';



const LoginPage = () => {
    
    const navigate = useNavigate();

    // controlli pre chiamata
    const [chiamata, setChiamata] = useState("")


    // chiamata API x login
    const handleSubmit = async () => {

    const codiceChiamata = chiamata.slice(0, 3) + "_" + chiamata.slice(3);
    alert(codiceChiamata);

    try {
        const res = await axios.post("http://localhost:3000/auth/login", {
            code: codiceChiamata
        });
        console.log("Login OK:", res.data);
        localStorage.setItem('token', res.data.access_token);

        navigate('/scelta-modalita')

    } catch (err) {
        console.error("Errore:", err);
    }

    setChiamata(''); //svuotamento celle
};

const token = () => {

    console.log(localStorage.getItem('token'))
}


    return (

        <>

            <img src={logo} alt="logo fimm"></img>


            <div className="flex items-center min-h-screen flex-col mt-[100px]">


                <div className='flex items-start justify-center flex-col leading-none'>

                    <p className='text-yellow-400 text-[150px] font-bold' >Queue</p>
                    <p className='text-orange-500 text-[150px] font-bold'>Management</p>
                    <p className='text-fuchsia-600 text-[150px] font-bold'>System</p>

                </div>

                <div className='mt-[80px]'>
                    
                    <InputOTP
                    maxLength={6}
                    value={chiamata}
                    onChange={(value) => setChiamata(value)}
                    >

                        <InputOTPGroup>
                            <InputOTPSlot index={0} />
                        </InputOTPGroup>
                        <InputOTPSeparator />

                        <InputOTPGroup>
                            <InputOTPSlot index={1} />
                        </InputOTPGroup>
                        <InputOTPSeparator />

                        <InputOTPGroup>
                            <InputOTPSlot index={2} />
                        </InputOTPGroup>
                        <InputOTPSeparator />

                        <InputOTPGroup>
                            <InputOTPSlot index={3} />
                        </InputOTPGroup>
                        <InputOTPSeparator />

                        <InputOTPGroup>
                            <InputOTPSlot index={4} />
                        </InputOTPGroup>
                        <InputOTPSeparator />

                        <InputOTPGroup>
                            <InputOTPSlot index={5} />
                        </InputOTPGroup>

                    </InputOTP>
                </div>


                <Button variant="outline" className='mt-[40px]' onClick={handleSubmit}>Invia</Button>
                <Button onClick={token}>GET token</Button>
            </div>
        </>

    )
}


export default LoginPage;