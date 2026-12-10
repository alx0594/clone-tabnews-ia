const nomes = ["ALEX", "LAYANE", "DUDA", "BENTO"];

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {nomes.map((nome) => (
        <p key={nome} style={{ fontSize: "2rem", fontWeight: "bold", margin: "0.5rem 0" }}>
          {nome}
        </p>
      ))}
    </main>
  );
}
