import React from 'react';
import ImageCard from './components/ImageCard';
import './App.css';
const images = [
  {
    id: 1,
    url: '/shinchan.png',
    title: 'Shinchan',
    description: 'The naughty and funny kid!',
  },
  {
    id: 2,
    url: '/doraemon.png',
    title: 'Doraemon',
    description: 'Magic robot cat from the future!',
  },
  {
    id: 3,
    url: '/ben10.png',
    title: 'Ben 10',
    description: 'Hero with the magic watch!',
  },
  {
    id: 4,
    url: '/pikachu.png',
    title: 'Pikachu',
    description: 'Your cute electric friend!',
  },
  {
    id: 5,
    url: '/tom_jerry.png',
    title: 'Tom and Jerry',
    description: 'The best cat and mouse duo!',
  },
  {
    id: 6,
    url: '/spongebob.png',
    title: 'SpongeBob',
    description: 'Happy friends from Bikini Bottom!',
  }
];

function App() {
  return (
    <React.Fragment>
      <div className="gallery-container">
        <header className="gallery-header">
          <h1>My Image Gallery</h1>
          <p>This is a simple React project to show some of my favorite cartoons.</p>
        </header>

        <section className="gallery-grid">
          {images.map((img) => (
            <ImageCard key={img.id} image={img} />
          ))}
        </section>
      </div>
    </React.Fragment>
  );
}

export default App;
