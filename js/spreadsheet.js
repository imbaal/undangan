 const scriptURL = "https://script.google.com/macros/s/AKfycbztNROeUFTPbRcDFyBcT-gCoSu0RGioYB1LYcHY9L5lXmLZXiOIuUhY6GTbo_4MqQUwJQ/exec"; 

    // Submit ucapan
    document.getElementById("wishForm").addEventListener("submit", async e=> {
      e.preventDefault();
      const nama = document.getElementById("nama").value;
      const ucapan = document.getElementById("ucapan").value;

      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors", // bypass CORS
        body: JSON.stringify( {type: "ucapan", nama, ucapan }),
        headers: { "Content-Type": "application/json" }
      }).then(() => {
        alert("Ucapan berhasil dikirim!");
        document.getElementById("wishForm").reset();
        loadWishes(); // reload daftar ucapan
      }).catch(err => {
        console.error("Error:", err);
      });
    });

    document.getElementById("hadirForm").addEventListener("submit", async e=> {
      e.preventDefault();
      const nama = document.getElementById("nama").value;
      const hadir = document.getElementById("hadir").value;
      const jumTamu = document.getElementById("jumlah").value;
      

      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors", // bypass CORS
        body: JSON.stringify( {type: "kehadiran", nama, hadir, jumlah }),
        headers: { "Content-Type": "application/json" }
      }).then(() => {
        alert("kehadiran berhasil dikirim!");
        document.getElementById("wishForm").reset();
        loadWishes(); // reload daftar ucapan
      }).catch(err => {
        console.error("Error:", err);
      });
    });
    

    function loadWishes() {
      fetch(scriptURL)
        .then(res => res.json())
        .then(data => {
          let ucapan = data.ucapan
          let list = document.getElementById("wishList");
          list.innerHTML = "";
          ucapan.reverse().forEach(wish => {
            
            let div = document.createElement("div");
            div.className = "wish";
            div.innerHTML = `<strong>${wish.nama}</strong><p>${wish.ucapan}</p>`;
            list.appendChild(div);
          });
        })
        .catch(err => {
          console.error("Gagal load ucapan:", err);
        });
    }
    function loadRsvp(){
        fetch(scriptURL)
        .then(res => res.json())
        .then(data => {
          let kehadiran = data.kehadiran
          let list = document.getElementById("rsvpList");
          list.innerHTML = "";
          kehadiran.reverse().forEach(rsvp => {
            
            let div = document.createElement("div");
            div.className = "rsvp";
            div.innerHTML = `<strong>${rsvp.nama}</strong><p>${rsvp.konfirmasi}</p>`;
            list.appendChild(div);
          });
        })
        .catch(err => {
          console.error("Gagal load kehadiran:", err);
        });
    }

    loadWishes();
    loadRsvp();
    