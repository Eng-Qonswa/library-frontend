import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const fetchBooks = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/books');
      setBooks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addBook = async () => {
    if (!title || !author) return alert('Please fill in both fields');
    try {
      await axios.post('http://localhost:8080/api/books', { title, author });
      setTitle('');
      setAuthor('');
      fetchBooks();
    } catch (error) {
      console.error(error);
    }
  };

  const loanBook = async (id) => {
    try {
      await axios.put(`http://localhost:8080/api/books/loan/${id}`);
      setBooks(prevBooks =>
          prevBooks.map(book =>
              book.id === id ? { ...book, isLoaned: true } : book
          )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const returnBook = async (id) => {
    try {
      await axios.put(`http://localhost:8080/api/books/return/${id}`);
      setBooks(prevBooks =>
          prevBooks.map(book =>
              book.id === id ? { ...book, isLoaned: false } : book
          )
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
      <div style={styles.container}>
        <h1 style={styles.header}>📚 My Library</h1>

        <div style={styles.form}>
          <input
              style={styles.input}
              placeholder="Book Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
          />
          <input
              style={styles.input}
              placeholder="Author"
              value={author}
              onChange={e => setAuthor(e.target.value)}
          />
          <button style={styles.addButton} onClick={addBook}>Add Book</button>
        </div>

        <div style={styles.bookList}>
          {books.map(book => (
              <div
                  key={book.id}
                  style={{
                    ...styles.bookCard,
                    borderLeft: `5px solid ${book.isLoaned ? '#e74c3c' : '#27ae60'}`,
                    backgroundColor: book.isLoaned ? 'rgba(255,230,230,0.9)' : 'rgba(234,250,241,0.9)',
                    animation: 'fadeIn 0.6s ease'
                  }}
              >
                <div>
                  <h2 style={styles.bookTitle}>{book.title}</h2>
                  <p style={styles.bookAuthor}>by {book.author}</p>
                  <p style={{...styles.status, color: book.isLoaned ? '#e74c3c' : '#27ae60'}}>
                    {book.isLoaned ? 'Loaned' : 'Available'}
                  </p>
                </div>
                <div style={styles.buttonGroup}>
                  <button
                      style={{...styles.button, backgroundColor: '#3498db'}}
                      onClick={() => loanBook(book.id)}
                      disabled={book.isLoaned}
                  >
                    Loan
                  </button>
                  <button
                      style={{...styles.button, backgroundColor: '#2ecc71'}}
                      onClick={() => returnBook(book.id)}
                      disabled={!book.isLoaned}
                  >
                    Return
                  </button>
                </div>
              </div>
          ))}
        </div>

        {/* Keyframes للأنيميشن */}
        <style>
          {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .bookCard:hover {
            transform: scale(1.05);
            transition: all 0.3s ease;
          }

          button:hover {
            opacity: 0.85;
            transition: 0.3s;
          }

          /* تحريك خفيف للخلفية */
          @keyframes backgroundMove {
            0% { background-position: center top; }
            50% { background-position: center bottom; }
            100% { background-position: center top; }
          }
        `}
        </style>
      </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    width: '100%',
    fontFamily: 'Arial, sans-serif',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: 20,
    backgroundImage: `
      linear-gradient(rgba(102, 51, 0, 0.5), rgba(102, 51, 0, 0.5)),
      url("https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1470&q=80")
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    animation: 'backgroundMove 30s ease-in-out infinite',
  },
  header: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#fff',
    textShadow: '2px 2px 6px rgba(0,0,0,0.7)',
    fontSize: 36,
  },
  form: {
    display: 'flex',
    gap: 10,
    marginBottom: 30,
    width: '100%',
    maxWidth: 800,
    justifyContent: 'center',
  },
  input: {
    padding: '10px 15px',
    fontSize: 16,
    borderRadius: 5,
    border: '1px solid #ccc',
    outline: 'none',
    flex: 1,
  },
  addButton: {
    padding: '10px 20px',
    fontSize: 16,
    borderRadius: 5,
    border: 'none',
    backgroundColor: '#8e44ad',
    color: '#fff',
    cursor: 'pointer',
  },
  bookList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: 20,
    width: '100%',
    maxWidth: 1000,
  },
  bookCard: {
    padding: 20,
    borderRadius: 10,
    boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '180px',
    transition: 'all 0.3s ease',
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  bookTitle: {
    margin: '0 0 5px 0',
    fontSize: 18,
    color: '#34495e',
  },
  bookAuthor: {
    margin: 0,
    fontSize: 14,
    color: '#7f8c8d',
  },
  status: {
    fontWeight: 'bold',
    marginTop: 10,
  },
  buttonGroup: {
    display: 'flex',
    gap: 10,
    marginTop: 15,
  },
  button: {
    flex: 1,
    padding: '8px 10px',
    color: '#fff',
    border: 'none',
    borderRadius: 5,
    cursor: 'pointer',
    fontSize: 14,
  },
};

export default App;