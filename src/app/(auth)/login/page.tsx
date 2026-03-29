"use client"
import LoadingPage from '@/src/components/shared/LoadingPage';
import dynamic from 'next/dynamic';
const LoginComponent = dynamic(() => import("@/src/components/shared/LoginComponent"), { 
  ssr: false,
  loading: () => <LoadingPage /> 
});
const Login = () => {
  return <LoginComponent />
}

export default Login