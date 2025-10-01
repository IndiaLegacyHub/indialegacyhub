"use client";

import { useEffect, useState } from "react";
import Navbar from "../../../components/Navbar";

export default function Marketplace(){
    const [product, setProduct] = useState(null);
    const [loadingProduct, setLoadingProduct] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            const productData =[
        {'id': 1, 'name': 'Rajasthani Miniature Painting', 'price': 1500, 'region': 'Rajasthan', 'image_url': '/static/images/rajasthan.jpg', 'story': 'A vibrant painting style known for its intricate details and historical themes.'},
        {'id': 2, 'name': 'Kashmiri Pashmina Shawl', 'price': 5000, 'region': 'Kashmir', 'image_url': '/static/images/pashmina.jpg', 'story': 'Crafted from the fine fleece of the Pashmina goat, a symbol of luxury and warmth.'},
        {'id': 3, 'name': 'Warli Tribal Art', 'price': 800, 'region': 'Maharashtra', 'image_url': '/static/images/warli.jpg', 'story': 'A form of ancient folk art from the Warli tribe, depicting daily life and nature.'},
        {'id': 4, 'name': 'Handcrafted Vase', 'price': 1500, 'region': 'Rajasthan', 'image_url': '/static/images/vase.jpg','story': 'Beautiful Indian vase.'},
        {'id': 5, 'name': 'Traditional Shawl', 'price': 2500, 'region': 'Kashmir', 'image_url': '/static/images/shawl.jpg','story': 'Warm and colorful shawl.'},
        {'id': 6, 'name': 'Wooden Sculpture', 'price': 3500, 'region': 'Rajasthan', 'image_url': '/static/images/sculpture.webp','story': 'Artistic wooden sculpture.'},
        {'id' :7, 'name': 'Pattachitra','price': 5000, 'region': 'Odisha', 'image_url': '/static/images/pattachitra.jpg','story': 'Pattachitra.'},
        {'id' :8, 'name': 'Dhokra Artifact','price': 10000,'region': 'Madhya Pradesh', 'image_url': '/static/images/dhokra.jpg', 'story': 'Dhokra Tribe Art.'},
        {'id' :9, 'name': 'Madhubani Art','price': 8000,'region': 'Bihar', 'image_url': '/static/images/madhubani.jpg', 'story': 'Madhubani Art, Bihar.'},
        {'id' :10, 'name': 'Tanjore Painting','price': 7000, 'region': 'Tamil Nadu', 'image_url': '/static/images/tanjora.jpg','story': 'Gond Tribe Art.'},
        {'id' :11, 'name': 'Saura Art','price': 6000,'region': 'Odisha', 'image_url': '/static/images/saura.jpg', 'story': 'Saura Tribe Art.'}
    ] 

    setProduct(productData);
    setLoadingProduct(false);
    
        }, 1000)

    }, []);
    return (
        <>
            <Navbar page="1" />
            <main className="relative text-black top-20 px-20 py-10 min-h-screen bg-gray-50">

                <h1 className="text-3xl font-bold underline">
                    Marketplace
                </h1>
            
                <p className="py-2">Explore a curated selection of authentic cultural artifacts and tribal art.</p>

                {loadingProduct && <p>Loading Products...</p>}

                {!loadingProduct && product &&
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
                    {product.map((prod) => (
                        <div key={prod.id} className="bg-white p-4 rounded-lg shadow-md">
                            <img src={prod.image_url} alt={prod.name} className="w-full h-48 object-cover rounded-md" />
                            <h2 className="text-xl font-semibold mt-2">{prod.name}</h2>
                            <p className="text-gray-600">Region: {prod.region}</p>
                            <p className="text-gray-800 font-bold mt-1">Price: ₹{prod.price}</p>
                        </div> ))}
                </div>
                }

            </main>
        </>
    )
}