  function updateCountdown() {
      const targetDate = new Date("December 22, 2025 10:00:00").getTime();
      const now = new Date().getTime();
      const timeLeft = targetDate - now;

      if (timeLeft <= 0) {
          document.getElementById("countdown").innerHTML = "Merry Christmas 2025!";
          return;
      }

      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

      document.getElementById("countdown-day").innerHTML =days;
      document.getElementById("countdown-hour").innerHTML =hours;
      document.getElementById("countdown-minute").innerHTML =minutes;
      document.getElementById("countdown-second").innerHTML =seconds;
  }
      setInterval(updateCountdown, 1000); // Update setiap detik