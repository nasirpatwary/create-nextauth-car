"use client"
import LoadingPage from '@/src/components/shared/LoadingPage';
import dynamic from 'next/dynamic';
const RegisterComponent = dynamic(() => import("@/src/components/shared/RegisterComponent"), { 
  ssr: false,
  loading: () => <LoadingPage /> 
});
const Register = () => {
  return <RegisterComponent />
}

export default Register