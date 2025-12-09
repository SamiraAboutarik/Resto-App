import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import ProductDetails from './pages/ProductDetails';
import Orders from './pages/Orders';
import AIPlanner from './pages/AIPlanner';
import BottomNav from './components/BottomNav';

export default function AppRouter(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Onboarding />} />
        <Route path='/home' element={<Home />} />
        <Route path='/categories' element={<Categories />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/orders' element={<Orders />} />
        <Route path='/planner' element={<AIPlanner />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/product/:id' element={<ProductDetails />} />
      </Routes>

      <BottomNav />
    </BrowserRouter>
  );
}
