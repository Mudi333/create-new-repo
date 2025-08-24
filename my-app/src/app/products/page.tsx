"use client"
import React, { useEffect, useState } from 'react'

type ProductType = {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    }
}

export default function Product() {
    const [products, setProducts] = useState<ProductType []>([])
    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
        .then(res => res.json())
        .then(data => setProducts(data))
    }, [])

  return (
    <div>
        <h1>Product Page</h1>
        <p>Xuyen fetched something in this page</p>
        <div>
            {products.map(product => (
                <div key={product.id}>
                    <h2>{product.title}</h2>
                    <p>{product.price}</p>
                    <img src={product.image} alt={product.title} width={100}/>
                </div>
            ))}
        </div>
    </div>
  )
}
