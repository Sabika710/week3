import Section1 from "@/components/Section1";
import Section2 from "@/components/Section2";
import Section3 from "@/components/Section3";
import Section4 from "@/components/Section4";
import React from "react";

// import Section1 from "@/components/section1"
export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050527] to-[#0b0f2a] text-white">

      {/* Navbar */}
      <Section1 />
  
      {/* <div className="flex justify-between items-center px-10 py-4 border-b border-gray-700">
        <h1 className="text-sm tracking-widest">NEXT JS</h1>
        <button className="bg-blue-500 px-4 py-1 rounded-full text-sm">
          Cv
        </button>
      </div> */}

      {/* Hero Section */}
      <Section2 />
      {/* <div className="flex flex-col items-center text-center py-16">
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

      <hr className="border-gray-700" /> */}

      {/* Services Cards */}
      <Section3 />
      {/* <div className="px-12 py-14">
        <h2 className="text-xl font-semibold mb-4">Services I Offer</h2>

        <p className="text-gray-400 text-sm max-w-4xl mb-10">
          Legendary assassin John Wick retired from his violent career after
          marrying the love of his life. Her sudden death leaves John in deep
          mourning.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Mycard />
          <Mycard />
          <Mycard />
          {/* <div className="bg-white text-black rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">⚒️</div>
            <h3 className="font-semibold">Dummy Text</h3>
            <p className="text-sm text-gray-600 mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div className="bg-white text-black rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">➕</div>
            <h3 className="font-semibold">Dummy Text</h3>
            <p className="text-sm text-gray-600 mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          <div className="bg-white text-black rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">⚙️</div>
            <h3 className="font-semibold">Dummy Text</h3>
            <p className="text-sm text-gray-600 mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div> */}
        {/* </div>
      // </div> */} */

      {/* Image Gallery Section */}
      <Section4 />
      {/* <div className="bg-[#050517] py-12">
        <div className="w-[90%] max-w-6xl mx-auto">
          <h2 className="text-xl font-semibold mb-6">
            Services I Offer
          </h2>

          <p className="text-gray-300 text-sm leading-relaxed mb-8">
            When sadistic mobster Iosef Tarasov and his thugs steal John’s prized
            car and kill the puppy that was a last gift from his wife, John
            unleashes the remorseless killing machine within and seeks vengeance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <img src="/download.jpg" className="rounded-md" />
            <img src="/jihad2.jpg" className="rounded-md" />
            <img src="/Screenshot 2024-10-07 151029.png" className="rounded-md" />
            <img src="/Screenshot 2024-10-07 151029.png" className="rounded-md" />
          </div>
        </div>
      </div> */}

    </div>
  );
}