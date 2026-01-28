import React from 'react'

function Mycard({h3, para}) {
  return (
    <div className="bg-white text-black rounded-xl p-6 text-center shadow-lg">
            <div className="text-3xl mb-3">⚒️</div>
            <h3 className="font-semibold">{h3}</h3>
            <p className="text-sm text-gray-600 mt-2">
              {para}
            </p>
          </div>

  )
}

export default Mycard