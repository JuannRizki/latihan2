interface BlogCardProps {
  title: string;
  description: string;
}

export default function BlogCard({ title, description }: BlogCardProps) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        margin: "10px",
        padding: "10px",
        borderRadius: "6px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h2 style={{ marginBottom: "8px" }}>{title}</h2>
      <p>{description}</p>
    </div>
  );
}
