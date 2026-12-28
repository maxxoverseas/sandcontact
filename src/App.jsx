const Contactform = () => {
  const loginUrl = "https://ortwo.tech/login";

  return (
    <div
      onClick={() => window.open(loginUrl, "_blank")}
      style={{
        width: "300px",
        padding: "25px",
        margin: "50px auto",
        backgroundColor: "#2563eb",
        color: "#ffffff",
        borderRadius: "12px",
        textAlign: "center",
        cursor: "pointer",
        fontSize: "20px",
        fontWeight: "bold",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      }}
    >
      Click Here to Login
    </div>
  );
};

export default Contactform;
