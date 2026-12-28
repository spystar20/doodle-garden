import React from "react"
const Heading = () => {
  return (
    <><div className="flex flex-col gap-3 justify-center py-6 items-center md:py-10 px-5">

      <h2 className="md:text-5xl text-3xl font-semibold font-heading capitalize text-center">
        online reservation
      </h2>

      <p className="text-sm text-center font-medium font-body capitalize text-primary/70">
        booking request{" "}
        <span className="text-primary font-semibold">
          +91 234 567 890
        </span>{" "}
        or fill out the form
      </p>

    </div></>
  )
}

export default Heading