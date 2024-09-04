import React from 'react'

const SectionTitle = ({title , subTitle , mb=14 ,  mt=0}) => {
  return (
    <div className={`text-center mb-${mb} mt-${mt}`}>
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="text-sm text-gray-500">{subTitle}</p>
      </div>
  )
}

export default SectionTitle
