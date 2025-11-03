// CSS
import styles from './Post.module.css';

import {useParams} from 'react-router-dom';
import {useFetchDocument} from '../../hooks/useFetchDocument';
import PostDetail from '../../components/PostDetail/PostDetail';

const Post = () => {
    const {id} = useParams();
    const {document: post, loading, error} = useFetchDocument("posts", id);

  return (
    <div className={styles.post_container}>
      {loading && <p>Carregando...</p>}
      <div>
        {post && <h3><PostDetail key={post.id} post={post}/></h3>}
      </div>
    </div>
  )
}

export default Post