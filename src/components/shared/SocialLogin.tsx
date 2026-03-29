
import { signIn } from "next-auth/react";
import { Button } from "@/src/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { BsGithub } from "react-icons/bs";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";

const SocialLogin = () => {
  const params = useSearchParams()
  const router = useRouter()
  const callbackUrl = params.get("callbackUrl") || "/"
  const handleSocialLogin = async (provider: string) => {
    const toastId = toast.loading(`Logging in with ${provider}...`)
    
    try {
      const res = await signIn(provider, {
        callbackUrl,
        redirect: false
      })
      
      if (res?.error) {
        toast.error("Authentication failed!", { id: toastId })
      } 
      
      if (res?.ok) {
        toast.success("Successfully logged in!", { id: toastId })
        router.push(callbackUrl)
        router.refresh()
      }
    } catch (error) {
      toast.success(`please waiting for login ${provider}`, { id: toastId })
    }
  }
  return (
    <>
      <p className="text-center underline underline-offset-8 text-gray-600 text-lg">
        Continue with social login
      </p>
      <div className="mb-4 mx-4 flex flex-wrap items-center justify-center gap-4">
        <Button
          onClick={() => handleSocialLogin("google")}
          type="button"
          variant="outline"
          className="cursor-pointer w-full md:w-fit"
        >
          <FcGoogle />
          Login with Google
        </Button>
        <Button
          onClick={() => handleSocialLogin("github")}
          type="button"
          variant="outline"
          className="cursor-pointer w-full md:w-fit"
        >
          <BsGithub />
          Login with Github
        </Button>
      </div>
    </>
  );
};

export default SocialLogin;
