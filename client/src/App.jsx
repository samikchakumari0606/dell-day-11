import React from 'react'
import Navbar from "./Components/Navbar"
import { Routes,Route, useLocation } from 'react-router-dom'
import Home from "./pages/Home"
import Movie from "./pages/Movie"
import MovieDetails from "./pages/MovieDetails"
import Favorite from "./pages/Favorite"
import SeatLayout from "./pages/SeatLayout"
import MyBookings from "./pages/MyBookings"
import  { Toaster } from 'react-hot-toast';
import Footer from "./Components/Footer"

const App = () => {


  const isAdminRoute = useLocation().pathname.startsWith('/admin')

  return (
    <>
      <Toaster/>
      
        {!isAdminRoute && <Navbar />}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movie />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/movies/:id/:date" element={<SeatLayout />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/favorite" element={<Favorite />} />

        </Routes>
           {!isAdminRoute && <Footer />}
     

    </>
  )
}

export default App
