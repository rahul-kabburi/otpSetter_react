import React, { useEffect, useRef, useState } from 'react'

function Otp() {
  const otpLength = 6
  const [otpFields, setOtpFields] = useState(new Array(otpLength).fill())
  const ref = useRef([])

  function handleKeyDown(e, index) {
    const key = e.key;

    // ✅ Arrow keys handled first
    if (key === "ArrowLeft" && index > 0) {
      e.preventDefault()
      ref.current[index - 1].focus();
      return;
    }

    if (key === "ArrowRight" && index < otpFields.length - 1) {
      e.preventDefault()
      ref.current[index + 1].focus();
      return;
    }

    

    // ✅ Backspace handled fully by React
    if (key === "Backspace") {
      e.preventDefault()
      const copyOtpFields = [...otpFields];
      copyOtpFields[index] = "";
      setOtpFields(copyOtpFields);
      if (index > 0) ref.current[index - 1].focus();
      return;   // <-- this return is important!
    }

    // ✅ Block anything that is not a digit
    if (!/^\d$/.test(key)) {
      e.preventDefault()
      return;
    }

    // ✅ Only React inserts the digit, browser does not
    e.preventDefault()
    const copyOtpFields = [...otpFields];
    copyOtpFields[index] = key;
    setOtpFields(copyOtpFields);

    if (index < otpFields.length - 1) {
      ref.current[index + 1].focus();
    }
    setTimeout(() => {
      e.preventDefault()
      if(ref.current[otpFields.length - 1]){
        // const copyOtpFields = [...otpFields];
        // setOtpFields(copyOtpFields.type = "password")
      }
    }, 1000);
  }

  
  useEffect(() => {
    ref.current[0].focus()
  },[])

  return (
    <>
      <h1 style={{ color: 'black', height: '40px', fontSize: '80px' }}>otp setter</h1>
      {
        otpFields.map((box, index) => (
          <input
            key={index}
            value={box}
            type="text"
            maxLength={1}
            style={{
              height: "4rem",
              width: "4rem",
              marginRight: "8px",
              textAlign: "center",
              fontSize: "2rem",
            }}
            onKeyDown={(e) => handleKeyDown(e, index)}
            ref={(currentInput) => (ref.current[index] = currentInput)}
          />
        ))
      }
    </>
  )
}

export default Otp
