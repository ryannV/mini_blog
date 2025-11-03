import styles from "./PostDetail.module.css";

import {Link, useLocation, useParams} from 'react-router-dom';

const PostDetail = ({post}) => {
  const loc = useLocation();
  const currentPath = loc.pathname;
  const {id} = useParams();
  
  return (
    <div className={styles.post_detail}>
        <img src={post.image} alt={post.title} />
        <h2>{post.title}</h2>
        <p className={styles.createdBy}>{post.createdBy}</p>
        <div className={styles.tags}>
            {post.tagsArray.map((tag) => (
                <p key={tag}><span>#</span>{tag}</p>
            ))} 
        </div>

        {currentPath !== `/posts/${id}` &&  
          <Link to={`/posts/${post.id}`} className="btn btn-outline">Ler</Link>
        }
    </div>
  )
}

export default PostDetail