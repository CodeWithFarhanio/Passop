import React from 'react'

const Navbar = () => {
    const gitimage = "https://images.seeklogo.com/logo-png/30/2/github-logo-png_seeklogo-304612.png"
    return (
        <div className='p-2 px-10 bg-gray-800 '>
            <div className="flex justify-between items-center max-w-3xl mx-auto">
                <div className='text-2xl text-white font-semibold'>
                    <div className='flex'>
                        <p className='text-green-600 font-bold'>&lt;</p> Pass<p className='text-green-600 font-semibold'>OP</p><p className='text-green-600 font-bold'>/&gt;</p>
                    </div>
                </div>
                <div>
                    <div className='h-10 w-25 items-center font-bold text-l text-white hover:bg-green-700  cursor-pointer bg-green-600 rounded-3xl flex'>
                        <img src={gitimage} alt="github" className='h-10 w-10' />
                        <a href="https://github.com/CodeWithFarhanio" target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
