import React from 'react';
import Link from 'next/link';

interface Params {
  id: number;
}

const reviews = [
    {
      id: 1,
      title: 'Great Product',
      comment: 'I really enjoyed using this product. It made my workflow so much easier.',
      rating: 5,
    },
    {
      id: 2,
      title: 'Average Product',
      comment: 'The product was okay, but could use some improvements.',
      rating: 3,
    },
    {
      id: 3,
      title: 'Terrible Product',
      comment: 'I had a bad experience with this product. It broke easily.',
      rating: 1,
    }

]

const ProductId = async ({params}: { params: Params }) => {

    const { id } = await params;
  return (
    <div>
      ProductId: {id}

      <div>
        {reviews.map((review) => (
          <div key={review.id}>
            <h3>{review.title}</h3>

           <Link href={`/prducts/${id}/reviewsDetails/${review.id}`}> <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer'>see more</button> </Link>
            
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductId