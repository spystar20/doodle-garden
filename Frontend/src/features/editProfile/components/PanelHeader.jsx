import React from 'react'
import { IoLocationOutline, IoShieldCheckmarkOutline, IoPersonOutline } from 'react-icons/io5'

const PanelHeader = () => {
  return (
  <div className="px-6 md:px-9 py-7 border-b border-black/10 flex items-center justify-between">
                            <div>
                                <p className="font-accent text-lg text-gray-400">
                                    {sections.find(item => item.name === type)?.number} / Account settings
                                </p>
                                <h2 className="font-heading text-2xl md:text-3xl uppercase">
                                    {type === 'Address' ? 'Delivery Address' : type === 'Security' ? 'Password & Security' : 'Personal Information'}
                                </h2>
                            </div>
                            <div className="w-11 h-11 bg-[#FFFFF8] rounded-full flex items-center justify-center">
                                {type === 'Address'
                                    ? <IoLocationOutline size={22} />
                                    : type === 'Security'
                                    ? <IoShieldCheckmarkOutline size={22} />
                                    : <IoPersonOutline size={22} />
                                }
                            </div>
                        </div>
  )
}

export default PanelHeader