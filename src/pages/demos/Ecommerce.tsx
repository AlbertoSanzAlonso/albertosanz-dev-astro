import React, { useState } from 'react';

import { Link } from 'react-router-dom';

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

const PRODUCTS: Product[] = [
    { id: 1, name: 'Premium Watch', price: 299.99, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400' },
    { id: 2, name: 'Wireless Headphones', price: 199.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400' },
    { id: 3, name: 'Smart Glasses', price: 159.99, image: 'https://images.unsplash.com/photo-1572032049909-e317c59507f3?auto=format&fit=crop&q=80&w=400' },
    { id: 4, name: 'Leather Bag', price: 89.99, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=400' },
];

const Ecommerce: React.FC = () => {
    // Removed unused translation hook
    const [cart, setCart] = useState<Product[]>([]);

    const addToCart = (product: Product) => {
        setCart([...cart, product]);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-text mb-2">Modern Shop</h1>
                    <p className="text-text-secondary">E-commerce Demo</p>
                </div>
                <div className="relative group">
                    <button className="p-3 bg-surface border border-border rounded-full hover:border-primary transition-colors">
                        <svg className="w-6 h-6 text-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        {cart.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                                {cart.length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PRODUCTS.map((product) => (
                    <div key={product.id} className="bg-surface rounded-xl overflow-hidden border border-border group hover:shadow-lg transition-all duration-300">
                        <div className="relative h-64 overflow-hidden">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button
                                    onClick={() => addToCart(product)}
                                    className="px-6 py-2 bg-white text-black font-medium rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-primary hover:text-white"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-text text-lg mb-1">{product.name}</h3>
                            <p className="text-primary font-bold">${product.price}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <Link to="/projects" className="text-primary hover:underline">← Back to Projects</Link>
            </div>
        </div>
    );
};

export default Ecommerce;
