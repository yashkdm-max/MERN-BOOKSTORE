import React, { useEffect, useState } from 'react';
import Navbar from '../componenets/Navbar.jsx';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import BookCard from '../componenets/BookCard.jsx';
import BookNotFound from '../componenets/BookNotFound';

const HomePage = () => {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get('/books')
        console.log(res.data)
        setBooks(res.data)
      } catch (error) {
        console.log("Error fetching books")
        console.log(error)
        toast.error("Failed to load books")
      } finally {
        setLoading(false)
      }
    }
    fetchBooks();
  }, [])
  return (

    <div className='min-h-screen'>
      <Navbar />

      <div className='max-w-7x1 mx-auto p-4 mt-6'>
        {loading && <div className='text-center text-primary py-10'>loading books ...</div>}
        {books.length === 0 && <BookNotFound />}
        {books.length > 0 && (
          <div className='grid grid-cols-1 md:grid-cols2 lg:grid-cols3 gap-6'>
            {books.map((book) => (
              <BookCard key={book._id} book={book} setBooks={setBooks} />
            ))}
          </div>

        )}

      </div>
    </div>


  )
}

export default HomePage
