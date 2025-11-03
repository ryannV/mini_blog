// CSS
import styles from './Home.module.css';

// Hooks
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { useFetchDocuments } from '../../hooks/useFetchDocuments';
import PostDetail from '../../components/PostDetail/PostDetail';

// Components

const Home = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const {documents: posts, loading, error} = useFetchDocuments("posts");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (query) {
      return navigate(`/search?q=${query}`);
    }
  }

  return (
    <div className={styles.home}>
        <h1>Busque pelos posts mais recentes!</h1>
        <form onSubmit={handleSubmit} className={styles.search_form}>
          <input 
            type="text" 
            placeholder="Ou busque por tags..."
            onChange={(e) => setQuery(e.target.value)}
            value={query}
          />
          <button className="btn btn-dark">Pesquisar</button>
        </form>

        <div>
          {loading && <p>Carregando...</p>}
          {error && <p className="error">{error}</p>}

          {posts && posts.map((post) => (
            <h3><PostDetail key={post.id} post={post}/></h3>
          ))}

          {posts && posts.length === 0 && (
            <div className={styles.noposts}>
              <p>Nao foram encontrados posts ate o momento.</p>
              <Link to="/posts/create" className="btn">Criar primeiro post</Link>
            </div>
          )}
        </div>
    </div>
  )
}

export default Home