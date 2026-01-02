import React from 'react'

interface Params {
    id: number;
    reviewID: number;
  }

const Reviews = async ({params}: { params: Params }) => {

    const { id, reviewID } = await params;

  return (
    <div>reviews for product {id} {reviewID} </div>
  )
}

export default Reviews