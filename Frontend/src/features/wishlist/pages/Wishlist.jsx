import React from 'react'
import { Link } from 'react-router-dom'
import { FaRegHeart } from 'react-icons/fa6'
import { ImSpinner8 } from 'react-icons/im'
import DishCard from '../../../Components/DishCard'
import { useWishlist } from '../hooks/hooks'
import Header from '../components/Header'
// Import your wishlist fetching hook here

const Wishlist = () => {

const {data,isLoading}= useWishlist()
console.log(data)
    const wishlistItems = data?.wishlist?.productIds || []

    return (
        <section className="min-h-screen bg-brand px-5 md:px-12 lg:px-20 py-16">

            {/* Heading */}
      <Header/>
            {/* Loading */}
            {/* Add your actual loading state here */}

            {/* Wishlist Items */}
            {wishlistItems?.length > 0 ? (
                <>
                    <div className="flex items-center justify-between mb-8 border-b border-primary/20 pb-4">
                        <h2 className="font-heading text-2xl uppercase">
                            Saved Dishes
                        </h2>

                        <p className="font-body text-sm text-primary/60">
                            {wishlistItems?.length} favourites
                        </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-7">
                        {wishlistItems?.map((product) => {
                            

                            return (
                                <DishCard
                                    key={product._id}
                                    image={product.image}
                                    link={`/menu/${product._id}`}
                                    category={product.category}
                                    price={product.price}
                                    title={product.title}
                                    desc={product.desc}
                                    rating={product.rating}
                                    Isveg={product.Isveg}
                                    isAdded={false}
                                    isWishlisted={true}
                                    productId={product._id}
                                />
                            )
                        })}
                    </div>
                </>
            ) : (

                /* Empty Wishlist */
                <div className="flex flex-col items-center justify-center text-center py-16">
                    <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center mb-6">
                        <FaRegHeart className="text-4xl text-red-400" />
                    </div>

                    <h2 className="font-heading text-3xl uppercase text-primary">
                        Nothing on the menu yet?
                    </h2>

                    <p className="font-body text-primary/60 max-w-sm mt-3 leading-relaxed">
                        Your wishlist is waiting for something delicious.
                        Explore our menu and save the dishes you love!
                    </p>

                    <Link
                        to="/menu"
                        className="mt-8 bg-primary text-brand px-9 py-3 rounded-full font-body text-sm hover:bg-primary/80 transition"
                    >
                        Explore Our Menu
                    </Link>
                </div>
            )}

        </section>
    )
}

export default Wishlist