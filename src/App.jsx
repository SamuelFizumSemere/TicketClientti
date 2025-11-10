import React, { useEffect, useState } from "react";

export default function App() {
  const [liput, setLiput] = useState([]);

  useEffect(() => {
    fetch("https://ticketguru-git-ticketguru.2.rahtiapp.fi/api/liput", {
      headers: {
        Authorization: "Basic " + btoa("admin:admin"),
      },
    })
      .then((res) => res.json())
      .then((data) => setLiput(data));
  }, []);

  function myyLippu(id) {
    const myynti = {
      kayttaja: { kayttaja_id: 1 },
      myyntirivit: [{ lippu: { lippu_id: id } }],
    };

    fetch("https://ticketguru-git-ticketguru.2.rahtiapp.fi/api/myynnit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + btoa("admin:admin"),
      },
      body: JSON.stringify(myynti),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Lippu myyty!");
      });
  }

  return (
    <div style={{ fontFamily: "Arial", padding: 20 }}>
      <h2>Lipputen myynti</h2>
      <ul>
        {liput.map((l) => (
          <li key={l.lippu_id}>
            ID: {l.lippu_id} – Myyty: {l.tila ? "Kyllä" : "Ei"}{" "}
            {!l.tila && (
              <button onClick={() => myyLippu(l.lippu_id)}>Myy</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
