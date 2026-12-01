import React from 'react'

export default function TabButton({children}: {children: React.ReactNode}) {
    function handleClick() {
        console.log('Tab button clicked')
    }
  return (
    <button onClick={handleClick}>{children}</button>
  )
}
