
import React, { useContext, useState } from 'react'
import {
    IoPersonOutline,
    IoLocationOutline,
    IoLockClosedOutline,
    IoArrowForwardOutline,
    IoCameraOutline
} from 'react-icons/io5'
import { Authorized } from '../../../AuthContext/AuthContext'
import { api } from '../../../../axios/api'

const EditProfile = () => {
    const {user}=useContext(Authorized)
    const [formData,setFormData]=useState({name:user.name,email:user.email,address:user?.address||'',phone:user?.phone||'',password:user.password})
    const [type,setType]=useState('Personal Information')
    const handleSubmit = async()=>{
        try{
const res = await api.put('/auth/edit/profile',{name:formData.name,email:formData.email,password:formData?.password,address:formData.address,phone:formData.phone,type})
console.log(res.data)

return res.data
        }catch(err){
console.log(err)
        }
    }
console.log(user)
    return (
        <main className="min-h-screen bg-[#FFFFF8] px-5 py-14 md:px-12">
            <div className="max-w-6xl mx-auto">

                {/* Page Heading */}
                <div className="border-b border-black/20 pb-8 mb-10">
                    <p className="font-accent text-xl text-gray-500">
                        Welcome back
                    </p>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                        <h1 className="font-heading text-5xl md:text-7xl uppercase tracking-tight">
                            My Account<span className="text-gray-400">.</span>
                        </h1>
                        <p className="font-body text-sm text-gray-500 max-w-xs">
                            Your personal space. Keep your details fresh and up to date.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-16">

                    {/* Sidebar */}
                    <aside>
                        <div className="bg-black text-white p-7">
                            <div className="relative w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-5">
                                <IoPersonOutline size={34} />
                                <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center">
                                    <IoCameraOutline size={16} />
                                </button>
                            </div>

                            <p className="font-accent text-white/60 text-lg">
                                Hello,
                            </p>
                            <h2 className="font-heading text-3xl uppercase">
                                {user?.name}
                            </h2>
                            <p className="text-white/50 text-xs mt-1 break-all">
                                {user?.email}
                            </p>

                            <div className="h-px bg-white/20 my-7" />

                            <nav className="space-y-5 font-body text-sm">
                                <a href="#personal" className="flex items-center gap-3 text-white">
                                    <IoPersonOutline size={18} />
                                    Personal Information
                                </a>
                                <a href="#address" className="flex items-center gap-3 text-white/50 hover:text-white transition">
                                    <IoLocationOutline size={18} />
                                    Delivery Address
                                </a>
                                <a href="#password" className="flex items-center gap-3 text-white/50 hover:text-white transition">
                                    <IoLockClosedOutline size={18} />
                                    Security
                                </a>
                            </nav>

                            <div className="mt-12 pt-5 border-t border-white/20">
                                <p className="font-accent text-white/50 text-sm">
                                    Doodle's Garden
                                </p>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-1">
                                    Made with care
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="space-y-14">

                        {/* Personal Information */}
                        <section id="personal">
                            <div className="flex items-start justify-between mb-8">
                                <div>
                                    <p className="font-accent text-lg text-gray-400">
                                        01 / Account details
                                    </p>
                                    <h2 className="font-heading text-3xl md:text-4xl uppercase">
                                        Personal Information
                                    </h2>
                                </div>
                                <IoPersonOutline size={25} className="text-gray-400 mt-3" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7">
                                <div>
                                    <label className="text-xs uppercase tracking-widest text-gray-500">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder={user?.name}
                                        onChange={(e)=>setFormData((prev)=>({...prev,name:e.target.value}))}
                                        value={formData.name}
                                        className="w-full bg-transparent border-b border-black/20 py-3 font-body text-sm outline-none focus:border-black transition"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs uppercase tracking-widest text-gray-500">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder={user?.phone||"Your phone number"}
                                        className="w-full bg-transparent border-b border-black/20 py-3 font-body text-sm outline-none focus:border-black transition"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="text-xs uppercase tracking-widest text-gray-500">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        placeholder={user?.email}
                                           onChange={(e)=>setFormData((prev)=>({...prev,email:e.target.value}))}
                                        value={formData.email}
                                        className="w-full bg-transparent border-b border-black/20 py-3 font-body text-sm outline-none focus:border-black transition"
                                    />
                                </div>
                            </div>

                            <button onClick={handleSubmit} className="mt-8 bg-black text-white px-7 py-3.5 flex items-center gap-8 text-xs uppercase tracking-widest hover:bg-gray-800 transition">
                                Save Changes
                                <IoArrowForwardOutline size={17} />
                            </button>
                        </section>

                        <div className="border-t border-black/15" />

                        {/* Delivery Address */}
                        <section id="address">
                            <div className="flex items-start justify-between mb-7">
                                <div>
                                    <p className="font-accent text-lg text-gray-400">
                                        02 / Where we deliver
                                    </p>
                                    <h2 className="font-heading text-3xl md:text-4xl uppercase">
                                        Delivery Address
                                    </h2>
                                </div>
                                <IoLocationOutline size={25} className="text-gray-400 mt-3" />
                            </div>

                            <div className="border border-black/15 p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-heading text-xl uppercase">
                                            Home Address
                                        </h3>
                                        <span className="text-[9px] uppercase tracking-widest bg-black text-white px-2 py-1">
                                            Default
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-400 font-body">
                                       {user?.address|| 'No delivery address added yet.'}
                                    </p>
                                </div>

                                <button className="border border-black px-5 py-3 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition">
                                    Add Address +
                                </button>
                            </div>
                        </section>

                        <div className="border-t border-black/15" />

                        {/* Password */}
                        <section id="password">
                            <div className="flex items-start justify-between mb-8">
                                <div>
                                    <p className="font-accent text-lg text-gray-400">
                                        03 / Account security
                                    </p>
                                    <h2 className="font-heading text-3xl md:text-4xl uppercase">
                                        Change Password
                                    </h2>
                                </div>
                                <IoLockClosedOutline size={25} className="text-gray-400 mt-3" />
                            </div>

                            <div className="space-y-7 max-w-xl">
                                {['Current Password', 'New Password', 'Confirm New Password'].map((field) => (
                                    <div key={field}>
                                        <label className="text-xs uppercase tracking-widest text-gray-500">
                                            {field}
                                        </label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                          
                                            
                                            className="w-full bg-transparent border-b border-black/20 py-3 font-body text-sm outline-none focus:border-black transition"
                                        />
                                    </div>
                                ))}
                            </div>

                            <button className="mt-8 bg-black text-white px-7 py-3.5 flex items-center gap-8 text-xs uppercase tracking-widest hover:bg-gray-800 transition">
                                Update Password
                                <IoArrowForwardOutline size={17} />
                            </button>
                        </section>

                    </div>
                </div>
            </div>
        </main>
    )
}

export default EditProfile
