import { useEffect, useState } from 'react'

function OtpGenerator() {
  const [otp, setOtp] = useState(null)
  const [secondsLeft, setSecondsLeft] = useState(0)

  const generateOtp = () => {
    const nextOtp = String(Math.floor(Math.random() * 1000000)).padStart(6, '0')
    setOtp(nextOtp)
    setSecondsLeft(30)
  }

  useEffect(() => {
    if (secondsLeft <= 0) {
      return
    }

    const timerId = setTimeout(() => {
      setSecondsLeft((value) => value - 1)
    }, 1000)

    return () => clearTimeout(timerId)
  }, [secondsLeft])

  const isExpired = otp !== null && secondsLeft === 0

  return (
    <section className="card card--otp">
      <h2>OTP Generator</h2>
      <>
        {otp === null ? (
          <p className="message">No OTP generated yet</p>
        ) : isExpired ? (
          <p className="message">OTP expired. Generate a new one.</p>
        ) : (
          <>
            <p className="value">{otp}</p>
            <p className="message">Expires in {secondsLeft}s</p>
          </>
        )}
      </>
      <>
        <button type="button" onClick={generateOtp} disabled={secondsLeft > 0}>
          Generate OTP
        </button>
      </>
    </section>
  )
}

export default OtpGenerator
