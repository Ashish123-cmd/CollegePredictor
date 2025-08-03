// src/components/Signup.js
function Signup() {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signup(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" onChange={(e) => setForm({ ...form, username: e.target.value })} />
      <input type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button type="submit">Sign Up</button>
    </form>
  );
}
