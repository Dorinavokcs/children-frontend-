import React from 'react'

type ChildProps={
    color:string;
}

const Child: React.FC<ChildProps> = ({color})=> {
  return (
    <div style={{color: color}}> I was crazy once..they locked me..</div>
  )
}

export default Child
