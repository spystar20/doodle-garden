
import React, { useContext, useEffect, useState } from 'react'
import {
    IoPersonOutline,
    IoLocationOutline,
    IoLockClosedOutline,
    IoArrowForwardOutline,
    IoCameraOutline,
    IoShieldCheckmarkOutline
} from 'react-icons/io5'
import { Authorized } from '../../../AuthContext/AuthContext'
import { api } from '../../../../axios/api'
import { toast } from 'sonner'

const EditProfile = () => {
    const { user, setUser } = useContext(Authorized)

    const [type, setType] = useState('Personal Information')

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        phone: '',
        password: '',
        currentPassword: '',
        confirmPassword: ''
    })

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name || '',
                email: user.email || '',
                address: user.address || '',
                phone: user.phone || ''
            }))
        }
    }, [user])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async () => {
        try {
            const payload = {
                type,
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                address: formData.address
            }

            if (type === 'Security') {
                if (!formData.currentPassword || !formData.password || !formData.confirmPassword) {
                    return toast.error('Please fill all password fields')
                }

                if (formData.password !== formData.confirmPassword) {
                    return toast.error('Passwords do not match')
                }

                payload.newPassword = formData.password
                payload.currentPassword = formData.currentPassword
            }

            const res = await api.put('/auth/edit/profile', payload)

            if (type === 'Personal Information') {
                setUser(prev => ({
                    ...prev,
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone
                }))
            }

            if (type === 'Address') {
                setUser(prev => ({
                    ...prev,
                    address: formData.address
                }))
            }

            toast.success(res.data.message)
        } catch (err) {
            toast.error(err.response?.data?.message || 'Something went wrong')
        }
    }

    const sections = [
        { name: 'Personal Information', icon: IoPersonOutline, number: '01' },
        { name: 'Address', label: 'Delivery Address', icon: IoLocationOutline, number: '02' },
        { name: 'Security', label: 'Password & Security', icon: IoLockClosedOutline, number: '03' }
    ]

    const inputStyle = "w-full bg-transparent border-b border-black/15 py-3 text-sm font-body outline-none focus:border-black transition placeholder:text-gray-400"

    const labelStyle = "text-[11px] uppercase tracking-[0.15em] text-gray-500 font-medium"

    return (
        <main className="min-h-screen bg-[#FFFFF8] px-4 py-10 md:px-10 lg:px-16">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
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

                <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-8 lg:gap-14">

                    {/* Sidebar */}
                    <aside className="h-fit">
                        <div className="bg-black text-white p-7">
                            <div className="relative w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-5">
                                <IoPersonOutline size={34} />
                                <button className="absolute bottom-0 right-0 w-7 h-7 bg-[#FFFFF8] text-black rounded-full flex items-center justify-center">
                                    <IoCameraOutline size={15} />
                                </button>
                            </div>

                            <p className="font-accent text-lg text-white/50">
                                Welcome back,
                            </p>
                            <h2 className="font-heading text-3xl uppercase break-words">
                                {user?.name}
                            </h2>
                            <p className="text-white/45 text-xs mt-1 break-all">
                                {user?.email}
                            </p>

                            <div className="h-px bg-white/15 my-7" />

                            <p className="text-[10px] uppercase tracking-[0.2em] text-white/35 mb-4">
                                Account Settings
                            </p>

                            <nav className="space-y-2">
                                {sections.map(item => {
                                    const Icon = item.icon
                                    const active = type === item.name

                                    return (
                                        <button
                                            key={item.name}
                                            onClick={() => setType(item.name)}
                                            className={`w-full flex items-center gap-3 p-3 text-left transition ${
                                                active
                                                ? 'bg-white text-black'
                                                : 'text-white/55 hover:bg-white/10 hover:text-white'
                                            }`}
                                        >
                                            <Icon size={19} />
                                            <span className="flex-1 text-sm font-body">
                                                {item.label || item.name}
                                            </span>
                                            <span className="text-[10px] opacity-50">
                                                {item.number}
                                            </span>
                                        </button>
                                    )
                                })}
                            </nav>

                            <div className="mt-12 pt-5 border-t border-white/15">
                                <p className="font-accent text-white/50 text-lg">
                                    Doodle's Garden
                                </p>
                                <p className="text-[9px] tracking-[0.2em] uppercase text-white/30">
                                    Made with care
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* Main Panel */}
                    <section className="bg-white border border-black/10 min-h-[480px]">

                        {/* Panel Header */}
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

                        <div className="p-6 md:p-9">

                            {/* Personal Information */}
                            {type === 'Personal Information' && (
                                <div className="space-y-8">
                                    <p className="text-sm text-gray-500 font-body">
                                        Update your personal details associated with your account.
                                    </p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                                        <div>
                                            <label className={labelStyle}>Full Name</label>
                                            <input
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="Enter your name"
                                                className={inputStyle}
                                            />
                                        </div>

                                        <div>
                                            <label className={labelStyle}>Phone Number</label>
                                            <input
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="Enter phone number"
                                                className={inputStyle}
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className={labelStyle}>Email Address</label>
                                            <input
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="Enter email address"
                                                className={inputStyle}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Address */}
                            {type === 'Address' && (
                                <div className="space-y-8">
                                    <p className="text-sm text-gray-500 font-body">
                                        Keep your delivery address updated so your orders reach you without any hassle.
                                    </p>

                                    <div className="bg-[#FFFFF8] border border-black/10 p-5">
                                        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">
                                            Saved Address
                                        </p>
                                        <p className="font-heading text-xl uppercase">
                                            Home Address
                                        </p>
                                        <p className="text-sm text-gray-500 mt-2">
                                            {user?.address || 'No delivery address saved yet.'}
                                        </p>
                                    </div>

                                    <div>
                                        <label className={labelStyle}>Delivery Address</label>
                                        <textarea
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            rows={4}
                                            placeholder="Enter your complete address"
                                            className={`${inputStyle} resize-none border border-black/15 px-4 py-3 mt-2 focus:border-black`}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Security */}
                            {type === 'Security' && (
                                <div className="space-y-7 max-w-xl">
                                    <p className="text-sm text-gray-500 font-body">
                                        Choose a strong password to keep your account secure.
                                    </p>

                                    {[
                                        { label: 'Current Password', name: 'currentPassword' },
                                        { label: 'New Password', name: 'password' },
                                        { label: 'Confirm New Password', name: 'confirmPassword' }
                                    ].map(field => (
                                        <div key={field.name}>
                                            <label className={labelStyle}>{field.label}</label>
                                            <input
                                                type="password"
                                                name={field.name}
                                                value={formData[field.name]}
                                                onChange={handleChange}
                                                placeholder="Enter password"
                                                className={inputStyle}
                                            />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Save Button */}
                            <div className="mt-10 pt-6 border-t border-black/10 flex justify-end">
                                <button
                                    onClick={handleSubmit}
                                    className="bg-black text-white px-7 py-3.5 flex items-center gap-7 text-xs uppercase tracking-widest hover:bg-gray-800 transition"
                                >
                                    {type === 'Security' ? 'Update Password' : 'Save Changes'}
                                    <IoArrowForwardOutline size={17} />
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    )
}

export default EditProfile
