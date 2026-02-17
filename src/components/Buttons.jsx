import React from 'react'
import { useNavigate } from 'react-router-dom'

function Buttons({ styleBtn , path , valueBtn , children}) {
    const navigateDetails =  useNavigate()
  return (

    <button className={`${styleBtn}`} onClick={(prev)=> prev(navigateDetails(`${path}`))}>{valueBtn || children}</button>
  )
}

export default Buttons