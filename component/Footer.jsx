
import React from 'react'

const Footer = () => {
    return (
        <footer className="bg-gray-800 px-4 py-4 sm:py-5">
            <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center text-center">

                {/* Logo */}
                <div className="flex items-center text-xl font-semibold sm:text-2xl">
                    <span className="font-bold text-green-600">&lt;</span>
                    <span className="text-white">Pass</span>
                    <span className="text-green-600">OP</span>
                    <span className="font-bold text-green-600">/&gt;</span>
                </div>

                {/* Copyright */}
                <p className="mt-2 text-sm text-white sm:text-base">
                    Created with <span className="text-red-500">❤</span> by Farhan
                </p>

            </div>
        </footer>
    )
}

export default Footer
