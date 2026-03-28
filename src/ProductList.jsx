import React from 'react';
import { useDispatch } from 'react-redux';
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
        description: "Air-filtering champion with easy-to-grow beautiful tendrils.",
        cost: "$12"
      },
      {
        name: "Peace Lily",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?q=80&w=1000&auto=format&fit=crop",
        description: "Elegant white blooms that remove unwanted toxins.",
        cost: "$18"
      }
    ]
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        name: "Lavender",
        image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop",
        description: "Calming scent, widely used in premium aromatherapy.",
        cost: "$20"
      },
      {
        name: "Jasmine",
        image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop",
        description: "Sweet fragrance, promotes relaxation and restful sleep.",
        cost: "$18"
      },
      {
        name: "Rosemary",
        image: "https://images.unsplash.com/photo-1595085189782-b7d605151522?q=80&w=1000&auto=format&fit=crop",
        description: "Invigorating pine-like scent, perfect for culinary use.",
        cost: "$14"
      }
    ]
  }
];

function ProductList() {
    const dispatch = useDispatch();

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
                            {category.plants.map((plant, plantIndex) => (
                                <div key={plantIndex} className="product-card">
                                    <div className="product-image-wrapper">
                                        <img src={plant.image} alt={plant.name} className="product-image" />
                                        <div className="product-overlay">
                                            <button 
                                                className="quick-add-btn"
                                                onClick={() => handleAddToCart(plant)}
                                            >
                                                Add to Cart - {plant.cost}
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
                                            >
                                                Buy
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;
