import React, { useEffect, useState } from "react";

export default function App() {
  const [liput, setLiput] = useState([]);

  useEffect(() => {fetchData()}, []);

  const fetchData = () => {
    fetch("https://ticketguru-git-ticketguru.2.rahtiapp.fi/api/liput", {
      headers: {
        Authorization: "Basic " + btoa("admin:admin"),
      },
    })
      .then((res) => res.json())
      .then((data) => setLiput(data));
  };

  function myyLippu(id) {
    const myynti = {
      kayttaja: { kayttaja_id: 1 },
      maksutapa: "oravannahka",
      paivamaara: "2020-10-01",
      tyyppi: "emmä tiiä",
      myyntirivit: [{
         lippu: { lippu_id: id },
         paivamaara: "1870-05-02",
         summa: 20.00
         }]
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
        alert("Lippu myyty!")
        fetchData();
      });
  }

  return (
    <div style={{ fontFamily: "Arial", padding: 20 }}>
      <h2>Lippujen myynti</h2>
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
