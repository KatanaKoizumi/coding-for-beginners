const navigator = `
<nav id="menu">
    <header class="major">
        <h2>Menu</h2>
    </header>
    <ul>
        <li><a href="index.html">Startseite</a></li>
        <li>
            <span class="opener">Lernweg</span>
            <ul>
                <li><a href="inworks.html">Scratch kennenlernen</a></li>
            </ul>
        </li>
        <li>
            <span class="opener">Grundlagen</span>
            <ul>
                <!-- <li><a href="inworks.html">Scratch Oberfläche</a></li>	-->
                <!-- <li><a href="inworks.html">Figuren auswählen</a></li> -->
                <!-- <li><a href="inworks.html">Hintergründe auswählen</a></li> -->
                <li><a href="aboutbuttons.html">Buttons</a></li>
                <li><a href="scenes.html">Szenen</a></li>
                <li><a href="variables.html">Punkte Zählen</a></li>
                <li><a href="movement.html">Figuren bewegen</a></li>
                <!-- <li><a href="inworks.html">Animationen</a></li> -->
                <!-- <li><a href="inworks.html">Soundeffekte</a></li> -->
                <!-- <li><a href="inworks.html">Musik</a></li> -->
                <!-- <li><a href="inworks.html">Ein Menü</a></li> -->						
            </ul>
        </li>
        <li><a href="gdd.html">Spieleentwicklungsdokument</a></li>
        <li>
            <span class="opener">Beispielprojekte</span>
            <ul>
                <li><a href="room-creator.html">Meine Zimmer</a></li>
                <li><a href="cat-care.html">Melinas Katzentempel</a></li>
            </ul>
        </li>
        <li><a href="resources.html">Extra Materialien</a></li>
    </ul>
</nav>
`;


document.getElementById("navjs").innerHTML = navigator;