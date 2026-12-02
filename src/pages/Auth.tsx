import { useEffect } from 'react'
import { useNavigate } from 'react-router'

const Auth = ({ children }:any) => {
    const token = localStorage.getItem("token")
    const navigate = useNavigate()

    useEffect(() => {
        if (!token) {
            navigate('/login')
        }
    }, [token, navigate])

    if (!token) {
        return null
    }

    return children
}

export default Auth