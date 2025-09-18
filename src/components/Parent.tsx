import React, { useState, type ReactNode } from 'react'

interface ParentProps {
    children: ReactNode;
}

const Parent = ({ children }: ParentProps) => {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setEmail] = useState<string>("");
    return (
        <>
            <form className='flex flex-col gap-1 p-4 bg-sky-200 rounded-lg shadow-2xl items-start text-black'>
                {children}
                <label htmlFor="">
                    Name:
                    <input
                        className='bg-cyan-100 
             rounded-lg 
             shadow-2xl'
                        type="text"
                        name="name"
                        id="name"
                        value={name} 
                        onChange={(e)=setName(e.target.value)}/>
                </label>
                <label htmlFor="">
                    Email:
                    <input
                        className='bg-cyan-100
                      rounded-lg 
                      shadow-2xl'
                        type="email"
                        name="email"
                        id="email" />
                </label>
                <label htmlFor="">
                    Password:
                    <input
                        className='bg-cyan-100 
                     rounded-lg
                      shadow-2xl'
                        type="password"
                        name="password"
                        id="password" />
                </label>

                <div className="buttons w-[100%] flex justify-center"></div>
                <button onClick={{(e)=>e.default}} >Submit</button>
            </form>
        </>
    )
}

export default Parent
