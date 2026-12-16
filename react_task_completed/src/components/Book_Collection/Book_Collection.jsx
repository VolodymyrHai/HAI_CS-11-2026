import './Book_Collection.css';

function Book({ image, name, oldPrice, newPrice }) {
    return (
        <div className='grid_column'>
            <img className='img_books' src={image} alt={name} />

            <div className='book_name'>
                {name}
            </div>

            <div>
                <span className='crossed_price'>${oldPrice}</span>{' '}
                <span className='current_price'>${newPrice}</span>
            </div>

            <button className='button_collection'>
                Add to cart
            </button>
        </div>
    );
}

const book_data = [
    { image: "/images/book-1.png", name: "Quiet Bloom", oldPrice: "50.00", newPrice: "24.00" },
    { image: "/images/book-2.png", name: "Sea of Light", oldPrice: "20.00", newPrice: "17.00" },
    { image: "/images/book-3.png", name: "Golden Silence", oldPrice: "23.00", newPrice: "12.00" },
    { image: "/images/book-4.png", name: "House of Ferns", oldPrice: "25.00", newPrice: "19.00" },
    { image: "/images/book-5.png", name: "Soft Horizons", oldPrice: "25.00", newPrice: "20.00" },
    { image: "/images/book-6.png", name: "Morning Glass", oldPrice: "10.00", newPrice: "7.00" }
]

function Book_Collection() {
    return (
        <section className='section_book_collection'>
            <div className='book_collection'>
                Book Collection
            </div>

            <div className='my_books'>
                My Books
            </div>

            <div className='grid_books'>
                {
                    book_data.map(el => <Book {...el} />)
                }
            </div>
        </section>
    );
}

export default Book_Collection;