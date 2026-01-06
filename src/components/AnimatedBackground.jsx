import bg from "../assets/bg.jpg";

export default function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0"
      style={{
        zIndex: -40,
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "brightness(0.5)",
      }}
    />
  );
}
