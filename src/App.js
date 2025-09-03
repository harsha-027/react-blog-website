// App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/header';
import BlogList from './components/BlogList';
import BlogPost from './components/BlogPost';
import About from './components/Aboutus';
import Login from './components/Login';
import Footer from './components/Footer';
import Signup from './components/Signup';
import Category from './components/Category';
import Tags from './components/Tags';  
import WriteBlog from './components/WriteBlog'; 
import 'font-awesome/css/font-awesome.min.css';
import './styles.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/post/:id" element={<BlogPost />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/categories" element={<Category />} /> 
          <Route path="/WriteBlog" element={<WriteBlog />} />

        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
