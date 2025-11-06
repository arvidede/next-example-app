import ClientComponent from "./ClientComponent";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      Server: {String(__IS_CLIENT__)}
      <br />
      <ClientComponent />
    </div>
  );
}
