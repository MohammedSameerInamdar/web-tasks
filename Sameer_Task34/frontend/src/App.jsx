import { useEffect, useState } from "react";
import { API } from "./config.js";

async function request(path, body) {
  const options = body
    ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
    : undefined;
  const res = await fetch(API + path, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

const emptyUser = { name: "", email: "" };
const emptyPost = { title: "", content: "", user: "" };

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [userForm, setUserForm] = useState(emptyUser);
  const [postForm, setPostForm] = useState(emptyPost);
  const [msg, setMsg] = useState("Loading... (the server may take a minute to wake up)");

  const loadData = async () => {
    setUsers(await request("/users"));
    setPosts(await request("/posts"));
  };

  useEffect(() => {
    loadData()
      .then(() => setMsg(""))
      .catch(() => setMsg("Could not reach the server. Please refresh."));
  }, []);

  const save = async (e, path, form, reset, done) => {
    e.preventDefault();
    try {
      await request(path, form);
      reset();
      await loadData();
      setMsg(done);
    } catch (err) {
      setMsg(err.message);
    }
  };

  const changeUser = (e) => setUserForm({ ...userForm, [e.target.name]: e.target.value });
  const changePost = (e) => setPostForm({ ...postForm, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>Users and Posts</h1>
      {msg && <p className="msg">{msg}</p>}

      <div className="forms">
        <form onSubmit={(e) => save(e, "/users", userForm, () => setUserForm(emptyUser), "User added")}>
          <h2>Add user</h2>
          <input name="name" placeholder="Name" value={userForm.name} onChange={changeUser} required />
          <input name="email" type="email" placeholder="Email" value={userForm.email} onChange={changeUser} required />
          <button>Add user</button>
        </form>

        <form onSubmit={(e) => save(e, "/posts", postForm, () => setPostForm(emptyPost), "Post added")}>
          <h2>Add post</h2>
          <select name="user" value={postForm.user} onChange={changePost} required>
            <option value="">Select user</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
            ))}
          </select>
          <input name="title" placeholder="Title" value={postForm.title} onChange={changePost} required />
          <textarea name="content" placeholder="Content" rows="3" value={postForm.content} onChange={changePost} required />
          <button>Add post</button>
        </form>
      </div>

      <h2>All posts</h2>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map((p) => (
        <article key={p._id}>
          <h3>{p.title}</h3>
          <p>{p.content}</p>
          <small>By {p.user?.name} ({p.user?.email})</small>
        </article>
      ))}
    </main>
  );
}

export default App;
