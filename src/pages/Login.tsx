import axios from 'axios'
import { useNavigate } from 'react-router'

const api = "https://test-swagger-2ph6.onrender.com"

type LoginValues = {
    email: string
    password: string
}

const Login = () => {
    const navigate = useNavigate()

    async function LoginFn(obj: LoginValues) {
        try {
            const { data } = await axios.post(api + "/auth/login", obj)

            localStorage.setItem("token", data.token)

            if (data.token) {
                navigate("/")
            }
        } catch (error) {
            console.error(error)
        }
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = e.currentTarget

        const obj: LoginValues = {
            email: form.email.value,
            password: form.password.value,
        }

        LoginFn(obj)
    }

    return (
        <div>
            <form onSubmit={handleSubmit} className='grid w-[250px] mx-auto gap-5'>
                <input
                    className='p-2 border-2 rounded-2xl'
                    type='email'
                    name='email'
                    placeholder='email'
                />

                <input
                    className='p-2 border-2 rounded-2xl'
                    type='password'
                    name='password'
                    placeholder='password'
                />

                <button type='submit'>submit</button>
            </form>
        </div>
    )
}

export default Login