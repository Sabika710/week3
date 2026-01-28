import React from 'react'
import Mycard from "@/components/Mycard";

function Section3() {
  return (
    <div className="px-12 py-14">
        <h2 className="text-xl font-semibold mb-4">Services I Offer</h2>

        <p className="text-gray-400 text-sm max-w-4xl mb-10">
          Legendary assassin John Wick retired from his violent career after
          marrying the love of his life. Her sudden death leaves John in deep
          mourning.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Mycard h3="Dummy Text" para="Lorem ipsum dolor sit amet consectetur adipisicing elit." />
          <Mycard h3="Dummy Text" para="Lorem ipsum dolor sit amet consectetur adipisicing elit." />
          <Mycard h3="Dummy Text" para="Lorem ipsum dolor sit amet consectetur adipisicing elit." />
          </div>
          </div>
  )
}

export default Section3