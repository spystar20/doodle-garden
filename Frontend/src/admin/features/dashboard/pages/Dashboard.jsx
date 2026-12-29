
import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingBag } from 'react-icons/fa'
import {
  
  FaIndianRupeeSign,
  FaCalendarCheck,
  FaUsers,
  FaArrowRight,
  FaChartLine
} from 'react-icons/fa6'
import PageHeader from '../../../components/PageHeader'

const Dashboard = () => {

  const stats = [
    {
      title: 'Total Orders',
      value: '0',
      icon: <FaShoppingBag />,
      desc: 'Orders received'
    },
    {
      title: 'Total Revenue',
      value: '₹0',
      icon: <FaIndianRupeeSign />,
      desc: 'Overall earnings'
    },
    {
      title: 'Reservations',
      value: '0',
      icon: <FaCalendarCheck />,
      desc: 'Booking requests'
    },
    {
      title: 'Customers',
      value: '0',
      icon: <FaUsers />,
      desc: 'Registered users'
    }
  ]

  const activities = [
    {
      title: 'Recent Orders',
      desc: 'Keep track of your latest customer orders.',
      link: '/admin/orders',
      empty: 'No recent orders to display.'
    },
    {
      title: 'Recent Reservations',
      desc: 'Stay updated with table booking requests.',
      link: '/admin/reservations',
      empty: 'No recent reservations to display.'
    }
  ]

  return (
    <div className="bg-primary min-h-screen text-brand px-5 md:px-12 py-5 w-full font-body">

      <PageHeader
        title="Dashboard"
        desc="Welcome to your Doodle's Garden administration panel."
      />

      {/* Statistics */}
      <section className="py-8">

        <h2 className="font-heading text-xl mb-5">
          Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          {stats.map((item, index) => (
            <div
              key={index}
              className="border border-brand/20 rounded-xl p-5 hover:border-brand/50 transition duration-300"
            >
              <div className="flex justify-between items-center">

                <p className="text-brand/60 text-sm">
                  {item.title}
                </p>

                <span className="text-brand/70 text-lg">
                  {item.icon}
                </span>

              </div>

              <h3 className="text-3xl font-heading mt-5">
                {item.value}
              </h3>

              <p className="text-xs text-brand/40 mt-2">
                {item.desc}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* Dashboard Content */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6 py-4">

        {/* Revenue */}
        <div className="xl:col-span-2 border border-brand/20 rounded-xl p-5 md:p-7">

          <div className="flex justify-between items-center mb-7">

            <div>
              <h2 className="font-heading text-xl">
                Revenue Overview
              </h2>

              <p className="text-brand/50 text-sm mt-1">
                Monitor your restaurant's earnings.
              </p>
            </div>

            <FaChartLine className="text-xl text-brand/60" />

          </div>

          <div className="h-60 border border-dashed border-brand/20 rounded-lg flex flex-col justify-center items-center gap-3">

            <FaChartLine className="text-3xl text-brand/30" />

            <p className="text-sm text-brand/50">
              Revenue data will appear here.
            </p>

          </div>

        </div>

        {/* Quick Links */}
        <div className="border border-brand/20 rounded-xl p-5 md:p-7">

          <h2 className="font-heading text-xl">
            Quick Access
          </h2>

          <p className="text-brand/50 text-sm mt-1 mb-6">
            Manage your restaurant.
          </p>

          <div className="flex flex-col">

            {[
              { title: 'Manage Menu', link: '/admin/manage-menu' },
              { title: 'Orders', link: '/admin/orders' },
              { title: 'Reservations', link: '/admin/reservations' }
            ].map((item, index) => (

              <Link
                key={index}
                to={item.link}
                className="flex justify-between items-center py-4 border-b border-brand/10 text-sm hover:pl-2 hover:text-brand/60 transition-all duration-300"
              >
                {item.title}
                <FaArrowRight className="text-xs" />
              </Link>

            ))}

          </div>

        </div>

      </section>

      {/* Recent Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-5">

        {activities.map((item, index) => (

          <div
            key={index}
            className="border border-brand/20 rounded-xl p-5 md:p-7"
          >

            <div className="flex justify-between items-center gap-3">

              <h2 className="font-heading text-xl">
                {item.title}
              </h2>

              <Link
                to={item.link}
                className="flex items-center gap-2 text-xs uppercase tracking-wide text-brand/60 hover:text-brand transition"
              >
                View All
                <FaArrowRight />
              </Link>

            </div>

            <p className="text-brand/50 text-sm mt-2">
              {item.desc}
            </p>

            <div className="h-32 flex justify-center items-center mt-5 border border-dashed border-brand/20 rounded-lg">

              <p className="text-sm text-brand/40">
                {item.empty}
              </p>

            </div>

          </div>

        ))}

      </section>

    </div>
  )
}

export default Dashboard
