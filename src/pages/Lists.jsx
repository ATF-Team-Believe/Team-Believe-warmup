import { useAuth } from '../context/AuthContext';

export default function Lists() {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="lists-page">
      <header className="lists-header">
        <h1>My Lists</h1>
        <div className="user-info">
          <span>Signed in as {user?.email}</span>
          <button onClick={handleLogout}>Log out</button>
        </div>
      </header>
      <main className="lists-content">
        <p>Your to-do lists will appear here.</p>
        <p className="hint">List create/rename/delete and item CRUD come in the next issue.</p>
      </main>
    </div>
  );
}
