import React, { useState } from 'react'

function HidePassword() {
    let [isVisible, setIsVisible] = useState(false)

    return (
        <div>
           
            
            <input  
                type={isVisible ? "text" : "password"} 
                placeholder="Enter your password"
            />

            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? "Hide Password" : "Show Password"}
            </button>
        </div>
    )
}

export default HidePassword