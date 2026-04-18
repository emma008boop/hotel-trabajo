export default function Feed() {
  const posts = [
    { id: 1, user: "Maria", content: "Me encanta este hotel!" },
    { id: 2, user: "Juan", content: "La vista es increíble" },
    { id: 3, user: "Ana", content: "Recomiendo el servicio de habitaciones" },
  ]

  return (
    <div className="w3-container" style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h3>Feed de la Red Social</h3>
      {posts.map((post) => (
        <div key={post.id} className="w3-card w3-margin-top w3-padding">
          <strong>{post.user}</strong>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  )
}