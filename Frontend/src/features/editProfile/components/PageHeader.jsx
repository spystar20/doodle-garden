import React from 'react'

const PageHeader = () => {
  return (
   <div className="mb-12">
                    <p className="font-accent text-xl text-gray-400 mb-1">
                        Your personal space
                    </p>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-black/15 pb-7">
                        <h1 className="font-heading text-5xl md:text-7xl uppercase tracking-tight">
                            My Account<span className="text-gray-400">.</span>
                        </h1>
                        <p className="font-body text-sm text-gray-500 max-w-xs">
                            Manage your details and make your experience yours.
                        </p>
                    </div>
                </div>
  )
}

export default PageHeader