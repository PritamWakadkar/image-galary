import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const Postshow = () => {
   const navigate = useNavigate()
      const handelClick= async (e)=>{
        e.preventDefault()

        const formdata = new FormData(e.target)
        axios.post("http://localhost:3000/create-post",formdata)
        .then((res)=>{
          navigate("/post")
         
        })
        .catch((err)=>{
         console.log(err);
         alert("error created post");
         
        })
      }



  return (
     <section className='create-post-section' >
        <h1 >Create post</h1>

         <form  onSubmit={handelClick} >
          <input type="file"  name='image' accept='image/*'  />
          <input type="text" name='caption' required  placeholder='Enter the caption'  />
          <button >Submit</button>
         </form>

     </section>
  )
}

export default Postshow