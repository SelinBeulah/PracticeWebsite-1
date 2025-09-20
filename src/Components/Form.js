import React from 'react'
import "../Components/Form.css"

const Form = () => {
  return (
    <>
    <div id="form">
        <div id="formBox">
            <form action="">
                <input type="text" placeholder='Enter Your Name'/><br /><br />
                <input type="email" placeholder='Enter Your Maild' /><br /><br />
                <textarea name="x" id="" cols={5} placeholder='Enter Message Here'></textarea>
            </form>
        </div>
    </div>
     
    </>
  )
}

export default Form