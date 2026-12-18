import { useLocation } from "react-router-dom"
import LoginForm from "../../components/LoginForm"
import RegisterForm from "../../components/RegisterForm";

const Home = () => {
    const location = useLocation();
  return (
    <div className='w-full h-full flex flex-col md:flex-row bg-(--bg) overflow-y-scroll'>
      <div className="w-full md:w-[40%] h-full flex flex-col justify-center items-center md:border-r px-1 md:px-2 bg-(--primary)">
        <h1 className="text-white">Apartment Complaint Management.</h1>
        <div className="w-full h-auto md:hidden flex flex-col items-center">
            {
                location.pathname == '/'? (
                    <>
                        {/*Option for google login button*/}
                        <div className="my-2 w-full flex justify-center">
                            <LoginForm />
                        </div>
                    </>
                ) : (
                <>
                    {/*Option for google login button*/}
                    <div className="my-2 w-full flex justify-center">
                        <RegisterForm />
                    </div>
                </>)
            }
        </div>
      </div>

      <div className="hidden md:w-[60%] md:h-full md:flex justify-center items-center">
        <div className="w-full flex flex-col items-center">
            {
                location.pathname == '/'? (
                    <>
                        {/*Option for google login button*/}
                        <div className="my-2">
                            <LoginForm />
                        </div>
                    </>
                ) : (
                <>
                    {/* <h2 className="text-(--text-h)">Create an account</h2> */}
                    {/* <p className="text-(--text-h)">Create an account to use dashboard</p> */}
                    {/*Option for google login button*/}
                    <div className="my-2">
                        <RegisterForm />
                    </div>
                    {/* <p className="self-center text-(--text-h)">Already have an account? <a className="text-[16px] text-(--primary)" href="/">SignIn here</a></p> */}
                </>)
            }
        </div>
      </div>
    </div>
  )
}

export default Home
