import React from "react"
import { Parallax } from "react-parallax"

const HeroSection = () => {
  return (
    <>
     <Parallax
    className="w-full min-h-[60vh] md:h-[46vh] lg:min-h-screen"
    bgImageSizes="cover"
    bgImage="https://i.pinimg.com/736x/2b/a9/dc/2ba9dcc8de042bbac2657c6777661cb7.jpg"
    strength={300}
  >
    <div className="absolute inset-0 bg-primary/30 min-h-screen"></div>

    <div className="text-center w-full flex justify-center items-center flex-col text-secondary h-[68vh] md:h-[46vh] lg:h-[85vh] lg:py-20 px-5">

      <h2 className="md:text-7xl capitalize text-4xl font-semibold font-brand">
        reserve a table
      </h2>

      <p className="font-body px-5 md:max-w-8/12 mt-3 text-center text-xs md:px-32 md:text-lg font-semibold">
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Debitis nihil
        sed, corrupti laudantium nesciunt minus nobis vero voluptatibus.
      </p>

    </div>
  </Parallax></>
  )
}

export default HeroSection