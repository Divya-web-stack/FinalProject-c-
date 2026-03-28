import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

const plantsArray = [
    {
        category: "Air Purifying Plants",
        plants: [
            {
                name: "Snake Plant",
                image: "https://images.unsplash.com/photo-1593482892280-5f252479e394?q=80&w=1000&auto=format&fit=crop",
                description: "Produces oxygen at night, perfect for bedrooms.",
                cost: "$15"
            },
            {
                name: "Spider Plant",
                image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1000&auto=format&fit=crop",
                description: "Air-filtering champion with beautiful tendrils.",
                cost: "$12"
            },
            {
                name: "Peace Lily",
                image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?q=80&w=1000&auto=format&fit=crop",
                description: "Elegant white blooms that remove unwanted toxins.",
                cost: "$18"
            },
            {
                name: "Aloe Vera",
                image: "https://images.unsplash.com/photo-1596547609652-fdd6610bde4e?q=80&w=1920&auto=format&fit=crop",
                description: "Healing sap and excellent air purificaton.",
                cost: "$10"
            },
            {
                name: "Boston Fern",
                image: "https://images.unsplash.com/photo-1600881333168-2ef49b341f30?q=80&w=1000&auto=format&fit=crop",
                description: "Lush fronds that add moisture to indoor air.",
                cost: "$16"
            },
            {
                name: "Rubber Plant",
                image: "https://images.unsplash.com/photo-1620127393450-4d56d782ac5c?q=80&w=1000&auto=format&fit=crop",
                description: "Broad leaves that absorb airborne chemicals.",
                cost: "$22"
            }
        ]
    },
    {
        category: "Aromatic Fragrant Plants",
        plants: [
            {
                name: "Lavender",
                image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop",
                description: "Calming scent, used in premium aromatherapy.",
                cost: "$20"
            },
            {
                name: "Jasmine",
                image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop",
                description: "Sweet fragrance, promotes relaxation and sleep.",
                cost: "$18"
            },
            {
                name: "Rosemary",
                image: "https://images.unsplash.com/photo-1595085189782-b7d605151522?q=80&w=1000&auto=format&fit=crop",
                description: "Invigorating pine-like scent, culinary favorite.",
                cost: "$14"
            },
            {
                name: "Mint",
                image: "https://images.unsplash.com/photo-1600854446452-f8cce8e29a99?q=80&w=1000&auto=format&fit=crop",
                description: "Refreshing aroma to energize any room.",
                cost: "$8"
            },
            {
                name: "Eucalyptus",
                image: "https://images.unsplash.com/photo-1502444007823-149b1aaffcc4?q=80&w=1000&auto=format&fit=crop",
                description: "Minty, spa-like scent for deep breathing.",
                cost: "$24"
            },
            {
                name: "Lemon Balm",
                image: "https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?q=80&w=1000&auto=format&fit=crop",
                description: "Citrusy fragrance to uplift your mood naturally.",
                cost: "$11"
            }
        ]
    },
    {
        category: "Low Maintenance Plants",
        plants: [
            {
                name: "ZZ Plant",
                image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=1000&auto=format&fit=crop",
                description: "Thrives in low light and requires infrequent watering.",
                cost: "$25"
            },
            {
                name: "Pothos",
                image: "https://images.unsplash.com/photo-1610450947098-de766347abfb?q=80&w=1000&auto=format&fit=crop",
                description: "Fast-growing vine that is virtually indestructible.",
                cost: "$13"
            },
            {
                name: "Cast Iron Plant",
                image: "https://images.unsplash.com/photo-1600853507119-a1b7ef3c48ba?q=80&w=1000&auto=format&fit=crop",
                description: "Survives neglect, low light, and temperature changes.",
                cost: "$30"
            },
            {
                name: "Jade Plant",
                image: "https://images.unsplash.com/photo-1555626906-fcf10d6851b4?q=80&w=1000&auto=format&fit=crop",
                description: "Succulent that stores water for weeks of no-fuss care.",
                cost: "$16"
            },
            {
                name: "Philodendron",
                image: "https://images.unsplash.com/photo-1542125587-991f86d6ec09?q=80&w=1000&auto=format&fit=crop",
                description: "Highly adaptable houseplant with beautiful leaves.",
                cost: "$19"
            },
            {
                name: "Chinese Evergreen",
                image: "https://images.unsplash.com/photo-1596547609652-fdd6610bde4e?q=80&w=1000&auto=format&fit=crop",
                description: "Tolerates poor light, dry air, and drought easily.",
                cost: "$21"
            }
        ]
    }
];

function ProductList() {
    const dispatch = useDispatch();
    
    // We get the items array from state to check which ones are already added
    const cartItems = useSelector((state) => state.cart.items);

    const handleAddToCart = (plant) => {
        dispatch(addItem({ 
            name: plant.name, 
            image: plant.image, 
            cost: Number(plant.cost.replace('$', '')) 
        }));
    };

    return (
        <div className="product-page">
            <div className="product-header">
                <h1>Our Premium Collection</h1>
                <p>Curated botanicals to elevate your space</p>
            </div>
            
            <div className="product-container">
                {plantsArray.map((category, index) => (
                    <div key={index} className="category-section">
                        <div className="category-title">
                            <h2>{category.category}</h2>
                            <div className="title-underline"></div>
                        </div>
                        <div className="product-grid">
                            {category.plants.map((plant, plantIndex) => {
                                // Check if this plant is in the cart
                                const isAdded = cartItems.some(item => item.name === plant.name);
                                
                                return (
                                <div key={plantIndex} className="product-card">
                                    <div className="product-image-wrapper">
                                        <img src={plant.image} alt={plant.name} className="product-image" />
                                        <div className="product-overlay">
                                            <button 
                                                className="quick-add-btn"
                                                onClick={() => handleAddToCart(plant)}
                                                disabled={isAdded}
                                                style={{ opacity: isAdded ? 0.7 : 1, cursor: isAdded ? 'not-allowed' : 'pointer' }}
                                            >
                                                {isAdded ? "Added to Cart" : `Add to Cart - ${plant.cost}`}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="product-info">
                                        <h3>{plant.name}</h3>
                                        <p className="description">{plant.description}</p>
                                        <div className="product-footer">
                                            <span className="cost">{plant.cost}</span>
                                            <button 
                                                className="add-to-cart-btn"
                                                onClick={() => handleAddToCart(plant)}
                                                disabled={isAdded}
                                                style={{ 
                                                    backgroundColor: isAdded ? '#ccc' : '',
                                                    borderColor: isAdded ? '#ccc' : '',
                                                    color: isAdded ? '#666' : '',
                                                    cursor: isAdded ? 'not-allowed' : 'pointer'
                                                }}
                                            >
                                                {isAdded ? "Added" : "Add to Cart"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;
