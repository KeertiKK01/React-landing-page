import { useState, useRef } from "react";

function Stats() {
  const [users, setUsers] = useState(0);
  const started = useRef(false);

  const startCount = () => {
    if (started.current) return; // repeat na ho
    started.current = true;

    let count = 0;
    const interval = setInterval(() => {
      count += 10;
      setUsers(count);

      if (count >= 1000) {
        setUsers(1000);
        clearInterval(interval);
      }
    }, 20);
  };

  return (
    <section className="stats">
      <h2>Trusted by</h2>

      <h1
        className="users"
        onMouseEnter={startCount}
      >
        {users}+ Users
      </h1>
    </section>
  );
}

export default Stats;
