// CSS
import styles from './Search.module.css' 

// hooks
import { useFetchDocuments } from '../../hooks/useFetchDocuments'
import useQuery from '../../hooks/useQuery'

// components
import PostDetail from '../../components/PostDetail/PostDetail';
import { Link } from 'react-router-dom';

const Search = () => {

    const query = useQuery();
    const search = query.get("q");

    const {documents: posts, loading, error} = useFetchDocuments("posts", search);
  return (
    <div className={styles.search_container}>
        <h2>Search</h2>
        <div>
            {posts && posts.length === 0 && (
                <div className={styles.noposts}>
                    <p>Não foram encontrados posts relacionados a sua busca "{search}"</p>
                    <Link to="/" className="btn btn-dark">Voltar</Link>
                </div>
            )}
            {loading && <p>Carregando...</p>}
            {error && <p className="error">{error}</p>}
            {posts && posts.map((post) => (
                <PostDetail key={post.id} post={post}/>
            ))}
        </div>
    </div>
  )
}

export default Search