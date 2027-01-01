import { Link } from 'react-router-dom';

export default function ListItem({ list }) {
  return (
    <div className="list-item">
      <Link to={`/lists/${list.id}`} className="list-name">
        {list.name}
      </Link>
      <p className="list-meta">
        Created {new Date(list.created_at).toLocaleDateString()}
      </p>
    </div>
  );
}
