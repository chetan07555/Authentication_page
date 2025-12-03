import axios from '@/lib/axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const Verify = () => {
    const {token} = useParams()
    const [status, setStatus] = useState("Verifying...")
    const navigate = useNavigate()

    useEffect(()=>{
        if(!token){
            setStatus("❌ Invalid verification link")
            return
        }
        const verifyEmail = async()=>{
            try {
                const res = await axios.post('/user/verify', {}, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                console.log(res);
                if(res.data.success){
                    setStatus("✅ Email Verified Successfully")
                    setTimeout(()=>{
                        navigate('/login')
                    }, 2000)
                }else{
                    setStatus("❌ Invalid or Expired Token")
                }
            } catch (error) {
                console.error("Verification Error:", error);
                console.error("Error response data:", JSON.stringify(error.response?.data, null, 2));
                const errorMsg = error.response?.data?.message || "Verification Failed. Please try again";
                setStatus(`❌ ${errorMsg}`)
                
            }
        };

        verifyEmail()
    },[token, navigate])
  return (
    <div className='relative w-full h-[760px] bg-green-100 overflow-hidden'>
       <div className='min-h-screen flex items-center justify-center'>
        <div className='bg-white p-6 rounded-xl shadow-md text-center w-[90%] max-w-md'>
            <h2 className='text-xl font-semibold text-gray-800'>{status}</h2>
        </div>
       </div>
    </div>
  )
}

export default Verify
