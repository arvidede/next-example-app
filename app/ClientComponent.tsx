"use client";

const secretFunction = __IS_CLIENT__
  ? () => console.log("client")
  : () => console.log("secret");

export default function ClientComponent() {
  console.log("Client:", __IS_CLIENT__);

  return (
    <div>
      <button onClick={secretFunction}>Click me</button>
    </div>
  );
}
