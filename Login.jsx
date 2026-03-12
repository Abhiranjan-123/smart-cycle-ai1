import { useState } from "react"
import axios from "axios"

function Login({close,openSignup}){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleLogin = async ()=>{

try{

const res = await axios.post("http://localhost:5000/login",{
email,
password
})

alert("Welcome "+res.data.name)

close()

}catch(err){

alert("User not found. Please signup first")

}

}

return(

<div className="modal">

<div className="auth-box">

<h2>Sign In</h2>

<input
type="email"
placeholder="Enter Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Enter Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={handleLogin}>Login</button>

<p>
Don't have account ?
<span onClick={openSignup}> Sign Up</span>
</p>

<button className="close" onClick={close}>Close</button>

</div>

</div>

)

}

export default Login