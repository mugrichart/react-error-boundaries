import React from 'react'

const MockComponent = () => {
    throw new Error("fake error")
  return (
    <div>
      <h1>Anything really</h1>
      <p>Looking into react error boundaries</p>
    </div>
  )
}

export default MockComponent
