import React from 'react'
import { FaRegHeart } from 'react-icons/fa6'

const Header = () => {
  return (
        <div>
              {/* <div className='w-[350px]'><img src="https://i.pinimg.com/736x/c8/4f/bd/c84fbdb2fa0f94f0df3ccc3f0f64fb44.jpg" className='rounded-full object-cover' alt="" /></div>   */}
            <div className="text-center mb-14">
                <p className="font-accent text-lg text-primary/60 mb-2">
                    A collection of your favourites
                </p>

                <h1 className="font-heading text-5xl md:text-7xl text-primary uppercase tracking-wide">
                    Your Little Cravings
                </h1>

                <p className="font-body text-primary/60 mt-4 text-sm md:text-base">
                    All the delicious things you've saved for later.
                </p>

                <div className="flex items-center justify-center gap-3 mt-6">
                    <span className="h-px w-12 bg-primary/30" />
                    <FaRegHeart className="text-red-500" />
                    <span className="h-px w-12 bg-primary/30" />
                </div>
            </div>
</div>  )
}

export default Header