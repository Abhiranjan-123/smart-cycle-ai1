import { useState } from "react"
import axios from "axios"

function Signup({close,openLogin}){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

const handleSignup = async ()=>{

try{

const res = await axios.post("http://localhost:5000/signup",{
name,
email,
password
})

alert("Signup Successful")

openLogin()

}catch(err){

alert("Signup Failed")

}

}

return(

<div className="modal">

<div className="auth-box">

<h2>Create Account</h2>

<input
placeholder="Full Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={handleSignup}>
Sign Up
</button>

<p>
Already have account ?
<span onClick={openLogin}> Sign In</span>
</p>

<button className="close" onClick={close}>Close</button>

</div>

</div>

)

}

export default Signup