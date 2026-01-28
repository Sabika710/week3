import React from 'react'

function Section2() {
  return (
    <div className="flex flex-col items-center text-center py-16">
        <h1 className="text-4xl font-semibold">John Wick</h1>
        <p className="text-lg text-gray-300 mt-2">Actor and Artist</p>

        <p className="max-w-xl text-sm text-gray-400 mt-4">
          John Wick is a 2014 American neo-noir action thriller film directed by
          Chad Stahelski, from a screenplay by Derek Kolstad.
        </p>

        <div className="flex gap-6 mt-6 text-xl">
          <span>fb</span>
          <span>yt</span>
          <span>in</span>
        </div>

        <div className="mt-10">
          <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center">
            <img
              src="/image.png"
              alt="profile"
              className="w-28 h-28 rounded-full object-cover"
            />
          </div>
        </div>
      </div>

    
  )
}

export default Section2