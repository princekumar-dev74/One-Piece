document.addEventListener("DOMContentLoaded", () => {
  const nodes = document.querySelectorAll(".kinetic-node");
  const traces = document.querySelectorAll(".energy-trace");
  const topBar = document.getElementById("frame-top");
  const bottomBar = document.getElementById("frame-bottom");
  const jpChars = document.querySelectorAll(".jp-char");
  const stage = document.getElementById("logo-stage");
  const oButton = document.getElementById("glyph-o-group");
  const cinemaBg = document.getElementById("cinema-container");
  const bgVideo = document.getElementById("bg-video");

  setTimeout(() => {
    traces.forEach((t) => (t.style.opacity = "0.4"));
  }, 1000);

  setTimeout(() => {
    oButton.style.opacity = "1";
    oButton.style.transform = "scale(1)";
  }, 1800);

  nodes.forEach((node, idx) => {
    const dynamicDelays = [2100, 2400, 2700, 3300, 3600, 3900];
    setTimeout(() => {
      node.style.opacity = "1";
      node.style.transform = "scale(1) translateZ(0)";
      node.style.filter = "blur(0px)";
    }, dynamicDelays[idx]);
  });

  setTimeout(() => {
    const iSilh = document.getElementById("glyph-i-silhouette");
    iSilh.style.opacity = "1";
    iSilh.style.transform = "scale(1) translateZ(0)";
  }, 3000);

  setTimeout(() => {
    traces.forEach((t) => (t.style.opacity = "0"));

    document.getElementById("bone-diagonal-1").style.opacity = "1";
    document.getElementById("bone-diagonal-1").style.transform =
      "rotate(42deg) scale(1)";
    document.getElementById("bone-diagonal-2").style.opacity = "1";
    document.getElementById("bone-diagonal-2").style.transform =
      "rotate(-42deg) scale(1)";

    document.querySelector(".straw-hat-container").style.opacity = "1";
    document.querySelector(".straw-hat-container").style.transform =
      "translateY(0px)";

    topBar.style.width = "calc(100% - 40px)";
    bottomBar.style.width = "calc(100% - 40px)";
  }, 4500);

  setTimeout(() => {
    document.getElementById("jp-subtitle").style.opacity = "1";
    jpChars.forEach((ch, idx) => {
      setTimeout(() => {
        ch.style.transform = "scale(1)";
      }, idx * 100);
    });
  }, 5200);

  setTimeout(() => {
    stage.classList.add("global-float");
    oButton.classList.add("btn-ready");
    const shimmers = document.querySelectorAll(".shimmer-overlay");
    shimmers.forEach((s) => s.classList.add("active-shimmer"));
  }, 6200);

  oButton.addEventListener("click", () => {
    if (!oButton.classList.contains("btn-ready")) return;

    stage.classList.remove("global-float");

    stage.classList.add("action-triggered");

    bgVideo.play().catch((error) => {
      console.log(
        "Video playback started after interaction restriction check:",
        error,
      );
    });

    setTimeout(() => {
      cinemaBg.classList.add("video-active");
    }, 3800);
  });
});
