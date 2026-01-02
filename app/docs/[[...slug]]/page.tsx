import React from 'react'

const CatchAll = async({params}: { params: { slug: string[] } }) => {

    const {slug} = await params

  return (
    <div>CatchAll

       <p>{slug}</p>
    </div>
  )
}

export default CatchAll